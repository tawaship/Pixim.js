import { Texture } from 'pixi.js';
import { ILoaderOption, LoaderBase, LoaderResource } from './LoaderBase';
export type TTextureLoaderRawResource = Texture | null;
export declare class TextureLoaderResource extends LoaderResource<TTextureLoaderRawResource> {
    destroy(): void;
    static removeCache(texture: Texture): void;
}
export type TTextureLoaderElementTarget = HTMLImageElement | HTMLVideoElement;
export type TTextureLoaderTarget = string | TTextureLoaderElementTarget;
export interface ITextureLoaderOption extends ILoaderOption {
}
export declare class TextureLoader extends LoaderBase<TTextureLoaderTarget, TTextureLoaderRawResource, TextureLoaderResource> {
    protected _loadAsync(target: TTextureLoaderTarget, options?: ITextureLoaderOption): Promise<TextureLoaderResource>;
    private _loadBaseTextureAsync;
}
