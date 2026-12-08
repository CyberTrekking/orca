import { dispatchWorkspaceTabCommand } from '@/lib/workspace/tabs/workspace-tab-commands'
import { useAppStore } from '@/store/index'
import { FLOATING_TERMINAL_WORKTREE_ID } from '../../../../../shared/workspace/identity/floating-workspace-id'

export function closeFloatingGuestTab(sourceId: string): void {
  const tab = useAppStore
    .getState()
    .unifiedTabsByWorktree[FLOATING_TERMINAL_WORKTREE_ID]?.find(
      (item) => item.contentType === 'browser' && item.entityId === sourceId
    )
  if (tab) {
    dispatchWorkspaceTabCommand({
      type: 'close',
      target: { kind: 'tab', worktreeId: FLOATING_TERMINAL_WORKTREE_ID, tabId: tab.id },
      floatingPanelGuestOwned: true
    })
  }
}
