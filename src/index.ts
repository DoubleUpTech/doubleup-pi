// Double Up for pi: the shared adapter bound to this host's config
// directory. Everything else lives in @doubleuptech/doubleup-core.

import { getAgentDir } from '@earendil-works/pi-coding-agent'
import { doubleupPiExtension } from '@doubleuptech/doubleup-core/pi'

export default doubleupPiExtension({ harness: 'pi', agentDir: getAgentDir })
