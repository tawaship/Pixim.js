import { ITickerData } from './Application';
import { Emitter } from './Emitter';
import { Task as _Task } from '@tawaship/task';
export interface ITaskData {
    emitter: Emitter;
}
export interface ITaskDelegate {
    (e: ITickerData): void;
}
/**
 * {@link https://tawaship.github.io/Task/index.html | @tawaship/task}
 */
export declare class Task extends _Task {
    private _piximData;
    constructor(tasks: ITaskDelegate | ITaskDelegate[], context: any);
    /**
     * Register task with event type.
     *
     * @param type Event type.
     * @param callback Callback when the event fires.
     * @returns
     */
    on(type: string, callback: ITaskDelegate): this;
    /**
     * Register one-time task with event type.
     *
     * @param type Event type.
     * @param callback Callback when the event fires.
     * @returns
     */
    once(type: string, callback: ITaskDelegate): this;
    /**
     * Unregister task with event type.
     *
     * @param type Event type.
     * @param callback Registered callback.
     * @returns
     */
    off(type: string, callback: ITaskDelegate): this;
    /**
     * Emit task.
     *
     * @param type Event type to emit.
     * @param args Argument(s) in callback.
     * @returns
     */
    emit(type: string, ...args: any[]): this;
    /**
     * Emit task with specifying a context.
     *
     * @param type Event type to emit.
     * @param context Context to execute the callback.
     * @param args Argument(s) in callback.
     * @returns
     */
    cemit(type: string, context: any, ...args: any[]): this;
    /**
     * Emit all task events.
     *
     * @param args Argument(s) in callback.
     * @returns
     */
    emitAll(...args: any[]): this;
    /**
     * Emit all task events with specifying a context.
     *
     * @param context Context to execute the callback.
     * @param args Argument(s) in callback.
     * @returns
     */
    cemitAll(context: any, ...args: any[]): this;
    /**
     * Remove callbacks grouped task event type.
     *
     * @param type
     * @returns
     */
    clear(type?: string): this;
    /**
     * Destroy instance.
     */
    destroy(): void;
}
