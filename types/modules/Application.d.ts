import { Application as PixiApplication, Container as PixiContainer } from "pixi.js";
import { Content } from './content/Content';
import { Emitter } from './Emitter';
export interface IContentDictionary {
    [id: string]: Content;
}
export interface IRootDictionary {
    [id: string]: PixiContainer;
}
export interface ILayerDictionary {
    [name: string]: Layer;
}
export interface ITickerData {
    delta: number;
}
export interface IAdjustDelegate {
    (app: Application): void;
}
export type TAutoAdjust = boolean | IAdjustDelegate;
export interface IAutoAdjustDelegate {
    (): void;
}
export type TAutoAdjuster = IAutoAdjustDelegate | null;
export interface IApplicationOption {
    /**
     * Parent node of canvas element.
     */
    container?: HTMLElement;
    /**
     * Whether to automatically resize the canvas when resizing the window.<br />
     * Or the resizing process to be executed at that time.
     */
    autoAdjust?: TAutoAdjust;
}
export interface IApplicationData {
    isRun: boolean;
    /**
     * {@link https://pixijs.download/v5.3.2/docs/PIXI.Application.html | PixiApplication}
     */
    app: PixiApplication;
    container: HTMLElement;
    layers: ILayerDictionary;
    autoAdjuster: TAutoAdjuster;
    roots: IRootDictionary;
    contents: IContentDictionary;
}
export interface ISize {
    width: number;
    height: number;
}
export interface IPosition {
    x: number;
    y: number;
}
export interface IHorizontal {
    x: number;
    width: number;
}
export interface IVertical {
    y: number;
    height: number;
}
export interface IRect extends ISize, IPosition {
}
export interface IDestroyOptions {
    children?: boolean;
    texture?: boolean;
    baseTexture?: boolean;
}
export declare class Layer extends PixiContainer {
}
export declare class Application extends Emitter {
    protected _piximData: IApplicationData;
    /**
     * @param pixiOptions Optional data for {@link https://pixijs.download/v5.3.2/docs/PIXI.Application.html | PixiApplication} constructor.
     * @param piximOptions Optional data for Pixim.
     */
    constructor(pixiOptions?: Object, piximOptions?: IApplicationOption);
    get app(): PixiApplication;
    get stage(): PixiContainer;
    get view(): HTMLCanvasElement;
    get container(): HTMLElement;
    set container(container: HTMLElement);
    /**
     * Whether application has layer.
     */
    private _hasLayer;
    /**
     * Add layer to application.
     */
    addLayer(name: string): this;
    /**
     * Remove layer form application.
     */
    removeLayer(name: string): this;
    /**
     * Attach content to application.
     */
    attachAsync(content: Content, layerName?: string): Promise<PixiContainer>;
    /**
     * Detach content from application.
     */
    detach(content: Content, stageOptions?: IDestroyOptions): this;
    /**
     * Start application and displa viewy.
     */
    play(): this;
    /**
     * Start application.
     */
    start(): this;
    /**
     * Stop application.
     */
    stop(): this;
    /**
     * Pause (or restart) application.
     */
    pause(paused: boolean): this;
    get autoAdjuster(): TAutoAdjuster;
    set autoAdjuster(autoAdjuster: TAutoAdjuster);
    /**
     * Pre process to destroy application.
     */
    preDestroy(): void;
    /**
     * Destroy application.
     */
    destroy(removeView?: boolean, stageOptions?: IDestroyOptions): this;
    private _destroyRoot;
    /**
     * Resize canvas to fit specified rectangle.
     *
     * @param rect Rectangle to adjust.
     */
    fullScreen(rect?: IRect): this;
    /**
     * Resize canvas to fit specified width.
     *
     * @param width Width to adjust.
     */
    adjustWidth(width?: number): this;
    /**
     * Resize canvas to fit specified height.
     *
     * @param height Height to adjust.
     */
    adjustHeight(height?: number): this;
    /**
     * Left justified with respect to the reference data.
     *
     * @param horizontal Horizontal data used to calculate the position.
     */
    toLeft(horizontal?: IHorizontal): this;
    /**
     * Center justified with respect to the reference data.
     *
     * @param horizontal Horizontal data used to calculate the position.
     */
    toCenter(horizontal?: IHorizontal): this;
    /**
     * Right justified with respect to the reference data.
     *
     * @param horizontal Horizontal data used to calculate the position.
     */
    toRight(horizontal?: IHorizontal): this;
    /**
     * Top justified with respect to the reference data.
     *
     * @param vertical Vertical data used to calculate the position.
     */
    toTop(vertical?: IVertical): this;
    /**
     * Middle justified with respect to the reference data.
     *
     * @param vertical Vertical data used to calculate the position.
     */
    toMiddle(vertical?: IVertical): this;
    /**
     * Bottom justified with respect to the reference data.
     *
     * @param vertical Vertical data used to calculate the position.
     */
    toBottom(vertical?: IVertical): this;
    private _getViewRect;
}
