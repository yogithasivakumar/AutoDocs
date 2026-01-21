// src/types/lovable-tagger.d.ts
// Minimal ambient module declaration for 'lovable-tagger'.
// Expand these types later if you need stronger typing.

declare module "lovable-tagger" {
  /** If the package exports named helpers, add them here.
   *  For now we declare a common helper that your config imports.
   */
  export function componentTagger(...args: any[]): any;

  const _default: {
    componentTagger?: (...args: any[]) => any;
    [key: string]: any;
  };
  export default _default;
}
