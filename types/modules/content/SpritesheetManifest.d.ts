import { SpritesheetLoader, SpritesheetLoaderResource, TSpritesheetLoaderRawResource, TSpritesheetLoaderTarget } from "../loader";
import { ManifestBase } from "./ManifestBase";
export declare class SpritesheetManifest extends ManifestBase<TSpritesheetLoaderTarget, TSpritesheetLoaderRawResource, SpritesheetLoaderResource> {
    protected _createLoader(): SpritesheetLoader;
}
