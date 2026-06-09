import { ILoaderOption, LoaderBase, LoaderResource } from "./LoaderBase";
export interface IJsonData {
    [name: string]: any;
}
export type TJsonLoaderRawResource = IJsonData;
export declare class JsonLoaderResource extends LoaderResource<TJsonLoaderRawResource> {
    destroy(): void;
}
export type TJsonLoaderTarget = string;
export interface IJsonLoaderOption extends ILoaderOption {
}
export declare class JsonLoader extends LoaderBase<TJsonLoaderTarget, TJsonLoaderRawResource, JsonLoaderResource> {
    protected _loadAsync(target: TJsonLoaderTarget, options?: IJsonLoaderOption): Promise<JsonLoaderResource>;
}
