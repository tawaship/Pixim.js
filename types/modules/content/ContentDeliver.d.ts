import { Container as PixiContainer } from 'pixi.js';
import { Container } from '../Container';
import { TJsonLoaderRawResource, TSoundLoaderRawResource, TSpritesheetLoaderRawResource, TTextureLoaderRawResource } from '../loader';
export interface IContentResourceDictionary {
    images: Record<string, Exclude<TTextureLoaderRawResource, null>>;
    spritesheets: Record<string, Exclude<TSpritesheetLoaderRawResource, null>>;
    sounds: Record<string, Exclude<TSoundLoaderRawResource, null>>;
    jsons: Record<string, Exclude<TJsonLoaderRawResource, null>>;
    [name: string]: Record<string, any>;
}
export type TContentLibary = typeof PixiContainer | typeof Container;
export type TContentLibraryDictionary = Record<string, TContentLibary>;
export type TContentVariableDictionary = Record<string, any>;
export interface IContentDeliverData {
    width: number;
    height: number;
    lib: TContentLibraryDictionary;
    resources: IContentResourceDictionary;
    vars: TContentVariableDictionary;
}
export declare class ContentDeliver {
    protected _piximData: IContentDeliverData;
    constructor(data: IContentDeliverData);
    /**
     * Content width.
     */
    get width(): number;
    /**
     * Content height.
     */
    get height(): number;
    /**
     * Defined classes in content.
     */
    get lib(): TContentLibraryDictionary;
    /**
     * Loaded resources.
     */
    get resources(): IContentResourceDictionary;
    /**
     * Defined variables by framework.
     */
    get vars(): TContentVariableDictionary;
}
