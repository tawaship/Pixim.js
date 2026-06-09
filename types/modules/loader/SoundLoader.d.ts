import { Howl } from 'howler';
import { ILoaderOption, LoaderBase, LoaderResource } from './LoaderBase';
export type TSoundLoaderRawResource = Howl | null;
export declare class SoundLoaderResource extends LoaderResource<TSoundLoaderRawResource> {
    destroy(): void;
}
export type TSoundLoaderTarget = string;
export interface ISoundLoaderOption extends ILoaderOption {
}
export declare class SoundLoader extends LoaderBase<TSoundLoaderTarget, TSoundLoaderRawResource, SoundLoaderResource> {
    protected _loadAsync(target: TSoundLoaderTarget, options?: ISoundLoaderOption): Promise<SoundLoaderResource>;
}
