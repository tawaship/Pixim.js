import { Emitter } from '@tawaship/emitter';
import { ILoaderOption, ILoaderXhrOption, LoaderBase, LoaderResource, TLoaderResourceVersion } from '../loader';
export interface IManifestClass<TTarget, TRawResource, TResource extends LoaderResource<TRawResource>> {
    new (type: string): ManifestBase<TTarget, TRawResource, TResource>;
}
export interface IResourceManagerData<T> {
    target: T;
    unrequired: boolean;
}
export interface IResourceManagerManifest<T> {
    [name: string]: IResourceManagerData<T>;
}
export interface IManifestOption {
    unrequired?: boolean;
}
export type TManifestResourceVersion = TLoaderResourceVersion;
export interface IManifestLoaderXhrOptionFacotryDelegate {
    (type: string, url: string): ILoaderXhrOption;
}
export type TManifestLoaderXhrOption = IManifestLoaderXhrOptionFacotryDelegate | boolean | ILoaderXhrOption;
export interface IManifestLoaderOption {
    basepath: string;
    version: TManifestResourceVersion;
    xhr: TManifestLoaderXhrOption;
    typeOptions: ILoaderOption;
}
export declare const EVENT_LOADER_ASSET_LOADED = "loaderAssetLoaded";
export declare abstract class ManifestBase<TTarget, TRawResource, TResource extends LoaderResource<TRawResource>> extends Emitter {
    protected _data: IResourceManagerManifest<TTarget>;
    protected _resources: Record<string, TResource>;
    private _type;
    constructor(type: string);
    /**
     * Register targetss.
     */
    add(targets: Record<string, TTarget>, options?: IManifestOption): void;
    get count(): number;
    /**
     * Get resources.
     */
    getAsync(options: IManifestLoaderOption): Promise<Record<string, TRawResource>>;
    protected abstract _createLoader(): LoaderBase<TTarget, TRawResource, TResource>;
    destroyResources(): void;
}
