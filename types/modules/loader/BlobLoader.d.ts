import { ILoaderOption, LoaderBase, LoaderResource } from "./LoaderBase";
export type TBlobLoaderRawResource = string;
export declare class BlobLoaderResource extends LoaderResource<TBlobLoaderRawResource> {
    destroy(): void;
}
export type TBlobLoaderTarget = string;
export interface IBlobLoaderOption extends ILoaderOption {
}
export declare class BlobLoader extends LoaderBase<TBlobLoaderTarget, TBlobLoaderRawResource, BlobLoaderResource> {
    protected _loadAsync(target: TBlobLoaderTarget, options?: IBlobLoaderOption): Promise<BlobLoaderResource>;
}
