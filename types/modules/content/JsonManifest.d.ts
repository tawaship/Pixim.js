import { JsonLoader, JsonLoaderResource, TJsonLoaderRawResource, TJsonLoaderTarget } from "../loader";
import { ManifestBase } from "./ManifestBase";
export declare class JsonManifest extends ManifestBase<TJsonLoaderTarget, TJsonLoaderRawResource, JsonLoaderResource> {
    protected _createLoader(): JsonLoader;
}
