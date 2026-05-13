import { Router } from 'express';
import { log } from '../utils/logger';
import { getWindguardMode, isDemoMode } from '../utils/mode';

const router = Router();

/**
 * GET /api/config/deployment
 * Returns deployment-related configuration from env vars.
 * Used by the frontend to populate the Hub URL selector.
 */
router.get('/deployment', (req, res) => {
  const hubIp = process.env.WINDGUARD_HUB_IP || null;
  const hubPort = process.env.WINDGUARD_PORT || '3143';
  const windguardMode = getWindguardMode();
  const demoMode = isDemoMode();

  log.debug(
    `Deployment config requested: ip=${hubIp}, port=${hubPort}, mode=${windguardMode ?? "unset"}`,
    'config'
  );

  res.json({
    hubIp,
    hubPort,
    windguardMode,
    isDemoMode: demoMode,
  });
});

export default router;
