import { ILoaderOption, LoaderBase, LoaderResource } from "./LoaderBase";
export type TJsLoaderRawResource = string;
export declare class JsLoaderResource extends LoaderResource<TJsLoaderRawResource> {
    destroy(): void;
    ref(): void;
}
export type TJsLoaderTarget = string;
export interface IJsLoaderOption extends ILoaderOption {
}
export declare class JsLoader extends LoaderBase<TJsLoaderTarget, TJsLoaderRawResource, JsLoaderResource> {
    protected _loadAsync(target: TJsLoaderTarget, options?: IJsLoaderOption): Promise<JsLoaderResource>;
}
