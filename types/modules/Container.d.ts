import { Container as PixiContainer } from 'pixi.js';
import { Task } from './Task';
import { ITickerData } from './Application';
export interface IContainerData {
    task: Task;
    taskEnabledChildren: boolean;
}
/**
 * {@link https://pixijs.download/v5.3.2/docs/docs/PIXI.Container.html}
 */
export declare class Container extends PixiContainer {
    protected _piximData: IContainerData;
    constructor(...args: any[]);
    /**
     * Executes the registered task.
     * This function is called automatically by Pixim.js every frame, so there is usually no need to execute this function separately.
     *
     * @param e
     * @returns
     */
    updateTask(e: ITickerData): void;
    /**
     * Whether the task works.
     */
    get taskEnabled(): boolean;
    set taskEnabled(enabled: boolean);
    /**
     * Whether the children and subsequent tasks work.
     */
    get taskEnabledChildren(): boolean;
    set taskEnabledChildren(enabled: boolean);
    /**
     * Task object that works only while it is being displayed.
     */
    get task(): Task;
    /**
     * Destroy instance.
     *
     * @override
     */
    destroy(...args: any[]): void;
}
