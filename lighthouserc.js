module.exports = {
  ci: {
    collect: {
      url: ['http://127.0.0.1:4012/'],
      numberOfRuns: 1,
      startServerCommand:
        'PORT=4012 DB_FILE=backend/data/lighthouse.db node backend/dist/server.js',
      startServerTimeout: 30000,
    },
    assert: {
      assertions: {
        'categories:performance': ['warn', { minScore: 0.9 }],
        'categories:accessibility': ['warn', { minScore: 0.7 }],
        'categories:best-practices': ['warn', { minScore: 0.9 }],
        'categories:seo': ['warn', { minScore: 0.8 }],
      },
    },
    upload: {
      target: 'temporary-public-storage',
    },
  },
};
