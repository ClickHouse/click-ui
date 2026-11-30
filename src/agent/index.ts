/**
 * UI SDK's agent bridge, re-exported so an app uses the same copy of the UI
 * SDK core that click-ui's components register with. Importing this entry
 * registers nothing and has no effect until `createAgent()` is called.
 *
 * Experimental: UI SDK marks its agent features as experimental, and only
 * click-ui components built on UI SDK parts (dialogs, menus, tabs, accordions,
 * checkboxes, switches, radios, popovers, tooltips, toasts) are visible to the
 * bridge. Text fields, buttons, Select, Table and Pagination are not.
 */
export { agentTools, createAgent, registerTools } from '@ui-sdk/react/agent';
export type {
  AgentAction,
  AgentChange,
  AgentComponent,
  AgentStep,
  ObservedChange,
} from '@ui-sdk/react/agent';
