import { useABSSync } from '@/hooks/useABSSync';
import { useBookOrbitLibrarySync } from '@/hooks/useBookOrbitLibrarySync';
import { useOPDSShelves } from '@/hooks/useOPDSShelves';
import { useOPDSSubscriptions } from '@/hooks/useOPDSSubscriptions';
import { usePullToRefresh } from '@/hooks/usePullToRefresh';

export function useLibraryRefresh(
  scroller: HTMLDivElement | null,
  pullLibrary: (fullRefresh?: boolean, verbose?: boolean) => Promise<void>,
) {
  const { checkOPDSSubscriptions } = useOPDSSubscriptions();
  const refreshOPDSShelves = useOPDSShelves();
  const { checkABSServers } = useABSSync();
  const { checkBookOrbitLibrary } = useBookOrbitLibrarySync();

  const refresh = async (fullRefresh: boolean) => {
    // No login gate: the file-sync pass works logged out; pullLibrary only
    // runs the native Readest Cloud pass when a user is signed in.
    await pullLibrary(fullRefresh, true);
    await checkOPDSSubscriptions(true);
    await refreshOPDSShelves();
    await checkABSServers();
    await checkBookOrbitLibrary();
  };

  usePullToRefresh(
    scroller,
    () => refresh(false),
    () => refresh(true),
  );
}
