import { ManifestBase, IManifestClass, IManifestOption, TManifestResourceVersion, TManifestLoaderXhrOption } from './ManifestBase';
import { TextureManifest } from './TextureManifest';
import { SpritesheetManifest } from './SpritesheetManifest';
import { SoundManifest } from './SoundManifest';
import { JsonManifest } from './JsonManifest';
import { ContentDeliver, IContentDeliverData, TContentLibraryDictionary } from './ContentDeliver';
import { Emitter } from '@tawaship/emitter';
import { Container } from 'pixi.js';
import { ILoaderOption, LoaderResource, TJsonLoaderTarget, TSoundLoaderTarget, TSpritesheetLoaderTarget, TTextureLoaderTarget } from '../loader';
export interface IContentAssetBasepath {
    [manifestKey: string]: string;
}
export interface IContentAssetVersion {
    [manifestKey: string]: TManifestResourceVersion;
}
export interface IContentAssetXhrOption {
    [manifestKey: string]: TManifestLoaderXhrOption;
}
export interface IContentAssetLoaderOption {
    [manifestKey: string]: ILoaderOption;
}
export interface IContentManifests {
    images: TextureManifest;
    spritesheets: SpritesheetManifest;
    sounds: SoundManifest;
    jsons: JsonManifest;
    [manifestKey: string]: ManifestBase<any, any, any>;
}
export interface IContentConfigData {
    width: number;
    height: number;
}
export interface IContentData {
    contentID: string;
    options: IContentOption;
    $: ContentDeliver;
    manifests: IContentManifests;
    additionalManifests: IContentManifests;
    preloadPromise: Promise<void> | null;
    postloadPromise: Promise<void> | null;
    contentDeliverData: IContentDeliverData;
}
export interface IContentOption {
    /**
     * Asset root path.
     */
    basepath?: string | IContentAssetBasepath;
    /**
     * Asset version.
     */
    version?: TManifestResourceVersion | IContentAssetVersion;
    /**
     * A header given when loading an asset, or a function that returns a header.
     * If a value that can be considered true is specified, fetch API will be used instead of the default Loader when loading each asset.
     */
    xhr?: TManifestLoaderXhrOption;
    typeOptions?: IContentAssetLoaderOption;
}
export interface IContentStaticData {
    config: IContentConfigData;
    manifests: IContentManifests;
    lib: TContentLibraryDictionary;
}
export declare class Content extends Emitter {
    protected static _piximData: IContentStaticData;
    protected _piximData: IContentData;
    private _loadedResourceHandler;
    /**
     * {@link EVENT_LOADER_ASSET_LOADED} fired when any of the assets are loaded.
     * @param options
     * @param piximData
     */
    constructor(options?: IContentOption, piximData?: IContentStaticData);
    /**
     * Register manifest class.
     */
    static registerManifest<T, U, V extends LoaderResource<U>>(key: string, Manifest: IManifestClass<T, U, V>): void;
    /**
     * Create a cloned content class.
     *
     * @param key Content name.
     * @return Cloned content class.
     */
    static create(key?: string): typeof Content;
    /**
     * Get cloned content.
     */
    static get(key: string): typeof Content;
    /**
     * Remove cloned content.
     *
     * @param key {string}
     */
    static remove(key: string): void;
    /**
     * Define assets for class.
     */
    static defineTargets<T>(key: string, targets: Record<string, T>, options?: IManifestOption): typeof Content;
    /**
     * Define image assets for class.
     */
    static defineImages(targets: Record<string, TTextureLoaderTarget>, options?: IManifestOption): typeof Content;
    /**
     * Define spritesheet assets for class.
     */
    static defineSpritesheets(targets: Record<string, TSpritesheetLoaderTarget>, options?: IManifestOption): typeof Content;
    /**
     * Define sound assets for class.
     */
    static defineSounds(targets: Record<string, TSoundLoaderTarget>, options?: IManifestOption): typeof Content;
    /**
     * Define json assets for class.
     */
    static defineJsons(targets: Record<string, TJsonLoaderTarget>, options?: IManifestOption): typeof Content;
    /**
     * Set the content settings.
     *
     * @param data Config data.
     */
    static setConfig(data: IContentConfigData): typeof Content;
    /**
     * Define libraries that is material of the content.<br />
     * In the constructor named root, Application passes a reference to ContentDeliver as an argument.<br />
     * By giving this argument to the child further, you will be able to access the data freely from anywhere.
     *
     * @param data Library data.
     */
    static defineLibraries(data: TContentLibraryDictionary): typeof Content;
    /**
     * ID of this content.
     */
    get contentID(): string;
    /**
     * Define assets for instance.
     *
     * @return Returns itself for the method chaining.
     */
    addTargets<T>(key: string, targets: Record<string, T>, options?: IManifestOption): this;
    /**
     * Define image assets for instance.
     *
     * @return Returns itself for the method chaining.
     */
    addImages(data: Record<string, TTextureLoaderTarget>, options?: IManifestOption): this;
    /**
     * Define spritesheet assets for instance.
     *
     * @return Returns itself for the method chaining.
     */
    addSpritesheets(targets: Record<string, TSpritesheetLoaderTarget>, options?: IManifestOption): this;
    /**
     * Define sound assets for instance.
     *
     * @return Returns itself for the method chaining.
     */
    addSounds(targets: Record<string, TSoundLoaderTarget>, options?: IManifestOption): this;
    /**
     * Define json assets for instance.
     *
     * @return Returns itself for the method chaining.
     */
    addJsons(targets: Record<string, TJsonLoaderTarget>, options?: IManifestOption): this;
    /**
     * Define valriables for instance.
     *
     * @return Returns itself for the method chaining.
     */
    addVars(data: Record<string, any>): this;
    /**
     * Prepare content.
     */
    prepareAsync(): Promise<void>;
    /**
     * Build content.
     */
    buildAsync(): Promise<Container>;
    /**
     * Preloads class assets.
     */
    preloadClassAssetAsync(): Promise<void>;
    /**
     * Preloads instance assets.
     */
    preloadInstanceAssetAsync(): Promise<void>;
    destroy(): void;
    get classAssetCount(): number;
    get instanceAssetCount(): number;
    get assetCount(): number;
    private _loadAssetAsync;
}
