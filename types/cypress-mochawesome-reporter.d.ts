declare module "cypress-mochawesome-reporter/plugin" {
  import type { PluginEvents } from "cypress";

  function mochawesomeReporterPlugin(on: PluginEvents): void;

  export = mochawesomeReporterPlugin;
}
