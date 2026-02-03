declare module '@babel/standalone' {
  export interface TransformOptions {
    presets?: string[];
    plugins?: string[];
    filename?: string;
    [key: string]: any;
  }

  export interface TransformResult {
    code: string | null;
    map: any;
    ast: any;
  }

  export function transform(
    code: string,
    options?: TransformOptions
  ): TransformResult;

  export function registerPlugin(name: string, plugin: any): void;
  export function registerPreset(name: string, preset: any): void;
}
