import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    'middlewares/express': 'src/middlewares/express.ts',
    'middlewares/fastify': 'src/middlewares/fastify.ts',
    'middlewares/koa': 'src/middlewares/koa.ts',
    'middlewares/nest': 'src/middlewares/nest.ts',
  },
  dts: true,
  sourcemap: true,
  format: ['esm', 'cjs'],
  clean: true,
  target: 'es2020',
  treeshake: true,
});


