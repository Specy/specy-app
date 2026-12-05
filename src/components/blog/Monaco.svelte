<script lang="ts">
    import { createEventDispatcher, onDestroy, onMount } from 'svelte';
    import type monaco from 'monaco-editor';
    import { type MonacoType } from './Monaco';
    import { Monaco } from './Monaco';
    import { generateTheme } from './monacoTheme';
    import type { IDisposable } from 'monaco-editor';

    export let disabled = false;
    export let code: string;
    export let highlightedLine = -1;
    export let hasError = false;
    export let language: 'typescript' | 'string';
    export let style = '';
    export let editor: monaco.editor.IStandaloneCodeEditor | null = null;
    export let config: monaco.editor.IStandaloneEditorConstructionOptions = {};
    let mockEditor: HTMLDivElement | null;
    let monacoInstance: MonacoType | null;

    const toDispose: (IDisposable | (() => unknown))[] = [];
    const dispatcher = createEventDispatcher<{
        change: string;
        breakpointPress: number;
    }>();
    let el: HTMLDivElement;

    onMount(async () => {
        monacoInstance = await Monaco.get();
        if (!el) return console.log('Wrapper element not valid', el);
        editor = monacoInstance.editor.create(el, {
            value: code,
            language: language.toLowerCase(),
            theme: 'custom-theme',
            minimap: { enabled: false },
            fontLigatures: true,
            fontFamily: 'Fira Code Variable',
            scrollbar: {
                vertical: 'auto',
                horizontal: 'auto',
            },
            glyphMargin: false,
            cursorBlinking: 'phase',
            fontSize: 16,
            smoothScrolling: true,
            cursorSmoothCaretAnimation: 'on',
            ...config,
        });
        const model = editor.getModel();
        const observer = new ResizeObserver(() => {
            if (!mockEditor) return;
            const bounds = mockEditor.getBoundingClientRect();
            editor?.layout({
                width: bounds.width,
                height: bounds.height,
            });
        });
        Monaco.setCustomTheme(generateTheme());
        observer.observe(mockEditor!);
        toDispose.push(() => observer.disconnect());
        const disposer = model?.onDidChangeContent(() => {
            code = editor?.getValue() ?? code;
            dispatcher('change', code);
        });
        toDispose.push(() => disposer?.dispose());
        let id = setTimeout(() => {
            //trigger to run the diagnostics on build
            editor?.setValue(code);
        }, 1000);
        toDispose.push(() => clearTimeout(id));
    });
    $: {
        if (editor && code !== editor.getValue()) {
            editor.setValue(code);
        }
    }

    onDestroy(() => {
        toDispose.forEach((d) => {
            if (typeof d === 'function') return d();
            d.dispose();
        });
        editor?.dispose();
    });

    $: decorations = editor?.createDecorationsCollection();
    $: {
        if (editor && decorations && monacoInstance) {
            decorations.set([
                ...(highlightedLine >= 0
                    ? [
                          {
                              range: new monacoInstance.Range(
                                  highlightedLine + 1,
                                  0,
                                  highlightedLine + 1,
                                  0,
                              ),
                              options: {
                                  className: hasError
                                      ? 'error-line'
                                      : 'selected-line',
                                  inlineClassName: 'selected-line-text',
                                  isWholeLine: true,
                              },
                          },
                      ]
                    : []),
            ]);
        }
    }

    $: {
        if (editor && highlightedLine > 0) {
            editor.revealLineInCenter(highlightedLine);
        }
    }
    $: editor?.updateOptions({ readOnly: disabled });
</script>

<div bind:this={mockEditor} class="mock-editor" {style}>
    {#if !editor}
        <div class="loading">Loading editor...</div>
    {/if}
    <div bind:this={el} class="editor"></div>
</div>

<style lang="scss">
    :global(.selected-line) {
        background-color: var(--accent);
        color: var(--accent-text);
    }

    :global(.runtime-token-Constant, .runtime-token-Constant-alt) {
        background: rgba(100, 74, 72, 0.2);
        border-radius: var(--radius-xs);
        border: solid 1px rgba(100, 74, 72, 1);
    }

    :global(.runtime-token-Regex, .runtime-token-Regex-alt) {
        background: rgb(78, 143, 121, 0.1);
        border-radius: var(--radius-xs);
        border: solid 1px rgb(78, 143, 121, 0.8);
    }

    :global(.overflow-guard, .monaco-editor) {
        border-radius: var(--radius-md);
    }

    :global(.error-line) {
        background-color: var(--red);
        color: var(--red-text);
    }

    :global(.selected-line-text) {
        color: var(--accent-text) !important;
    }

    :global(.find-widget) {
        border-radius: var(--radius-sm) !important;
        top: 1rem !important;
        right: 1rem !important;
    }

    :global(.editor-widget.suggest-widget) {
        border-radius: var(--radius-sm) !important;
        overflow: hidden;
    }

    :global(.monaco-editor-overlaymessage .message) {
        border-radius: var(--radius-sm) !important;
        border-bottom-left-radius: 0 !important;
    }

    :global(.monaco-inputbox) {
        border-radius: var(--radius-sm);
    }

    :global(.monaco-hover) {
        border-radius: var(--radius-sm);
        box-shadow: 0 3px 10px rgb(0 0 0 / 0.2);
        border: 1px solid var(--accent2) !important;
    }

    :global(
        .monaco-editor .monaco-hover .hover-row:not(:first-child):not(:empty)
    ) {
        border-top: 1px solid var(--accent2) !important;
    }

    :global(.find-widget) {
        transform: translateY(calc(-100% - 1.2rem)) !important;
    }

    :global(.find-widget.visible) {
        transform: translateY(0) !important;
    }

    .mock-editor {
        display: flex;
        position: relative;
        flex: 1;
    }

    :global(.breakpoint-glyph),
    :global(.hovered-glyph) {
        width: calc(22px - 0.6rem) !important;
        height: calc(22px - 0.6rem) !important;
        margin-top: 0.3rem;
        cursor: pointer;
        margin-left: 0.6rem;
        background-color: var(--accent);
        border-radius: var(--radius-full);
        corner-shape: var(--corner-shape-round, round);
    }

    :global(.hovered-glyph) {
        background-color: var(--accent2) !important;
    }

    .editor {
        display: flex;
        position: absolute;
        flex: 1;
        box-shadow: 0 3px 10px rgb(0 0 0 / 0.2);
    }

    .loading {
        display: flex;
        width: 100%;
        height: 100%;
        justify-content: center;
        align-items: center;
        background-color: var(--secondary);
        color: var(--secondary-text);
        border-radius: var(--radius-md);
        animation: infinite 3s pulse ease-in-out;
        position: absolute;
    }

    @keyframes pulse {
        0% {
            background-color: var(--secondary);
        }
        50% {
            background-color: var(--primary);
        }
        100% {
            background-color: var(--secondary);
        }
    }
</style>
