// Feature patches applied on top of the captured build. Each entry:
//   { chunk: 'NetworkConfig', why: '...', find: '<exact minified text>', replace: '<text>' | fn }
// `find` must occur exactly once in the chunk (after earlier patches in the list are applied),
// otherwise the build fails. That is intentional: a new capture must be re-checked by hand.
import { nfsNetworkPatches } from './nfs-network.mjs';
import { consolidatedPatches } from './consolidated.mjs';

export const chunkPatches = [...nfsNetworkPatches, ...consolidatedPatches];
