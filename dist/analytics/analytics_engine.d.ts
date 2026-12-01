import { Analytics } from "./analytics_utils.js";
import { type IDatabaseDriver } from "../core/db_driver.js";
import { type DatabaseManager } from "../core/main.js";
export declare function get_analytics_object(): Analytics;
export declare function refresh_analytics(): Promise<void>;
export declare function init_analytics(db_driver: IDatabaseDriver, manager: DatabaseManager): Promise<void>;
//# sourceMappingURL=analytics_engine.d.ts.map