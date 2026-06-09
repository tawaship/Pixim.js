export declare abstract class LoaderResource<T> {
    protected _data: T;
    protected _error: any;
    constructor(data: T, error: any);
    abstract destroy(): void;
    get data(): T;
    get error(): any;
}
export interface IFetchRequestOption {
    [key: string]: string;
}
export interface ILoaderXhrOption {
    requestOptions?: IFetchRequestOption;
}
export interface ILoaderResolvedParam {
    src: string;
    xhr?: ILoaderXhrOption;
}
export interface ILoaderXhrOptionFacotryDelegate {
    (url: string): ILoaderXhrOption;
}
export type TLoaderResourceVersion = string | number;
export interface ILoaderOption {
    basepath?: string;
    version?: TLoaderResourceVersion;
    xhr?: ILoaderXhrOption | boolean | ILoaderXhrOptionFacotryDelegate;
}
export declare abstract class LoaderBase<TTarget, TRawResource, TResource extends LoaderResource<TRawResource>> {
    /**
     * Callback when one of the resources has succeeded loading.
     */
    onLoaded?: (resource: TResource) => void;
    loadAsync(target: TTarget, options?: ILoaderOption): Promise<TResource>;
    protected abstract _loadAsync(target: TTarget, options?: ILoaderOption): Promise<TResource>;
    loadAllAsync(targets: Record<string, TTarget>, options?: ILoaderOption): Promise<Record<string, TResource>>;
    protected _resolveParams(target: any, options?: ILoaderOption): ILoaderResolvedParam;
}
