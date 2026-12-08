import { toast } from 'sonner'
import { translate } from '@/i18n/i18n'
import { extractIpcErrorMessage } from '@/runtime/errors/ipc-error'
import { useAppStore } from '@/store/index'
import { openNewTerminalTabInWorkspace } from '@/store/terminals/tabs/creation/terminal-active-workspace-creation'
import { FLOATING_TERMINAL_WORKTREE_ID } from '../../../../../shared/workspace/identity/floating-workspace-id'
import { openDocumentInFloatingWorkspace } from './open-document-in-floating-workspace'

/** Floating creation goes through the shared workspace commands; the floating ID stands in for a group. */
export const floatingTerminalCreateActions = {
  createFloatingTerminalTab: (): void => {
    void openNewTerminalTabInWorkspace(useAppStore.getState, FLOATING_TERMINAL_WORKTREE_ID)
  },
  createFloatingBrowserTab: (): void => {
    void useAppStore
      .getState()
      .openNewBrowserTabInActiveWorkspace(FLOATING_TERMINAL_WORKTREE_ID)
      .catch((error) => {
        toast.error(error instanceof Error ? error.message : String(error))
      })
  },
  createFloatingMarkdownTab: (): void => {
    void useAppStore.getState().openNewMarkdownInActiveWorkspace(FLOATING_TERMINAL_WORKTREE_ID)
  },
  openFloatingMarkdownTab: (groupId?: string): void => {
    void (async () => {
      try {
        const document = await window.api.app.pickFloatingMarkdownDocument()
        if (document) {
          openDocumentInFloatingWorkspace(useAppStore.getState().openFile, document, {
            targetGroupId: groupId
          })
        }
      } catch (error) {
        toast.error(
          extractIpcErrorMessage(
            error,
            translate(
              'components.toastFallbacks.markdownOpenFailed',
              'Failed to open markdown file.'
            )
          )
        )
      }
    })()
  }
}

export type FloatingTerminalCreateActions = typeof floatingTerminalCreateActions
