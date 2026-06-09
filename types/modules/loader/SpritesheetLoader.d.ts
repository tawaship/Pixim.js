import { ITextureDictionary } from 'pixi.js';
import { ILoaderOption, LoaderBase, LoaderResource } from './LoaderBase';
export type TSpritesheetLoaderRawResource = ITextureDictionary;
export declare class SpritesheetLoaderResource extends LoaderResource<TSpritesheetLoaderRawResource> {
    destroy(): void;
}
export interface ISpritesheetJson {
    frames: {
        [name: string]: any;
    };
    meta: {
        [name: string]: any;
        image: string | HTMLImageElement;
    };
}
export type TSpritesheetLoaderTarget = string | ISpritesheetJson;
export interface ISpritesheetLoaderOption extends ILoaderOption {
    textureVersion?: string | number;
}
export declare class SpritesheetLoader extends LoaderBase<TSpritesheetLoaderTarget, TSpritesheetLoaderRawResource, SpritesheetLoaderResource> {
    protected _loadAsync(target: TSpritesheetLoaderTarget, options?: ISpritesheetLoaderOption): Promise<SpritesheetLoaderResource>;
    private _loadJsonAsync;
    private _loadTextureAsync;
}
