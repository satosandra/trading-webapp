module.exports = {
  apps: [
    {
      name: 'ksb-frontend',
      script: './node_modules/.bin/next',
      args: 'start',
      cwd: '/var/www/frontend',
      instances: 1,
      exec_mode: 'fork',

      env: {
        NODE_ENV: 'production',
        PORT: 3000
      },

      error_file: '/var/log/apps/frontend/err.log',
      out_file: '/var/log/apps/frontend/out.log',
      log_file: '/var/log/apps/frontend/combined.log',

      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',

      watch: false,
      ignore_watch: ['node_modules', 'logs', '.git'],

      max_memory_restart: '1G',

      restart_delay: 4000,
      max_restarts: 10,
      min_uptime: '10s',

      // Health monitoring
      kill_timeout: 5000,
      wait_ready: true,
      listen_timeout: 8000,

      merge_logs: true,
      instance_var: 'INSTANCE_ID',
      shutdown_with_message: true
    }
  ]
};