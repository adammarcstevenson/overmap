declare module '*.html' {
  const content: string
  export default content
}

declare module '*.css'

// Values injected at build time by webpack (mode) and dotenv-webpack
declare const process: {
  env: {
    NODE_ENV: string
    GOOGLE_MAPS_KEY: string
  }
}
