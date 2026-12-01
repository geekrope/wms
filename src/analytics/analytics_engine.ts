import { Analytics } from "./analytics_utils.js";
import { type IDatabaseDriver } from "../core/db_driver.js";
import { type DatabaseManager } from "../core/main.js";
import { get_element } from "../core/dom_utils.js";
import { refresh_activity_plot } from "./analytics_activity.js";
import { refresh_climate_plot } from "./analytics_climate.js";
import { refresh_expiration_plot } from "./analytics_expiration.js";
import { refresh_coocurence_plot } from "./analytics_coocurence.js";

let analytics_object: Analytics | undefined = undefined;

export function get_analytics_object(): Analytics {
    if (!analytics_object) throw new Error("Analytics object is not initialized.");
    return analytics_object;
}

export async function refresh_analytics(): Promise<void> {
    const heatmap_container = get_element("analyticsHeatmapContainer");
    await refresh_activity_plot(heatmap_container);

    const expiration_container = get_element("analyticsExpirationContainer");
    await refresh_expiration_plot(expiration_container);

    const climate_container = get_element("analyticsClimateContainer");
    await refresh_climate_plot(climate_container);

    const coocurence_container = get_element("analyticsCoocurenceContainer");
    await refresh_coocurence_plot(coocurence_container);
}

export async function init_analytics(db_driver: IDatabaseDriver, manager: DatabaseManager): Promise<void> {
    analytics_object = new Analytics(db_driver, manager);

    const smoothing_slider = get_element<HTMLInputElement>("analyticsSmoothingSlider");
    smoothing_slider.addEventListener("input", async () => {
        const climate_container = get_element("analyticsClimateContainer");
        await refresh_climate_plot(climate_container);
    });

    for (const id of ["analyticsExtremeHighs", "analyticsExtremeLows"]) {
        get_element<HTMLInputElement>(id).addEventListener("change", async () => {
            const climate_container = get_element("analyticsClimateContainer");
            await refresh_climate_plot(climate_container);
        });
    }

    const prominence_slider = get_element<HTMLInputElement>("analyticsProminenceSlider");
    prominence_slider.addEventListener("input", async () => {
        const climate_container = get_element("analyticsClimateContainer");
        await refresh_climate_plot(climate_container);
    });

    const refresh_coocurence = async () => {
        const coocurence_container = get_element("analyticsCoocurenceContainer");
        await refresh_coocurence_plot(coocurence_container);
    };
    for (const id of ["analyticsCoocurenceAdd", "analyticsCoocurenceRemove"]) {
        get_element<HTMLInputElement>(id).addEventListener("change", refresh_coocurence);
    }
    get_element<HTMLInputElement>("analyticsCoocurenceDepthSlider").addEventListener("input", refresh_coocurence);

    await refresh_analytics();
    window.onresize = async () => {
        await refresh_analytics();
    }
}