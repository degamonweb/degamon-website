import { sendGAEvent } from "@next/third-parties/google";

type SendClickCTAEventParams = {
  cta_type:
    | "get_info"
    | "explore_monster"
    | "join_whatsapp"
    | "start_create"
    | "start_collect";
  source: "home" | "degalog" | "detail";
};

type SendViewHomeSectionEventParams = {
  section: "hero" | "overview" | "monster_list" | "degamon_world" | "cta";
};

type SendSearchMonsterEventParams = {
  keyword: string;
  keyword_length: number;
  has_result: boolean;
};

type SendApplyFilterEventParams = {
  page: "home" | "degalog";
  filter_type: "element" | "weakness" | "sort";
  filter_value: string;
};

type SendSelectMonsterEventParams = {
  monster_id: string;
  monster_name: string;
  source: "home" | "degalog";
};

type SendViewMonsterDetailEventParams = {
  monster_id: string;
  monster_name: string;
};

type SendEngageMonsterEventParams = {
  action: "like" | "bookmark" | "share";
  monster_id: string;
};

type SendSubmitMonsterEventParams = {
  monster_id: string;
  monster_name: string;
};

type SendSubmitMonsterFailedEventParams = {
  reason: "image_too_large" | "invalid_format" | "timeout" | string;
};

export const sendClickCTAEvent = (params: SendClickCTAEventParams) => {
  sendGAEvent("event", "click_cta", params);
};

export const sendViewHomeSectionEvent = (
  params: SendViewHomeSectionEventParams
) => {
  sendGAEvent("event", "view_home_section", params);
};

export const sendSearchMonsterEvent = (
  params: SendSearchMonsterEventParams
) => {
  sendGAEvent("event", "search_monster", params);
};

export const sendApplyFilterEvent = (params: SendApplyFilterEventParams) => {
  sendGAEvent("event", "apply_filter", params);
};

export const sendSelectMonsterEvent = (
  params: SendSelectMonsterEventParams
) => {
  sendGAEvent("event", "select_monster", params);
};

export const sendViewMonsterDetailEvent = (
  params: SendViewMonsterDetailEventParams
) => {
  sendGAEvent("event", "view_monster_detail", params);
};

export const sendEngageMonsterEvent = (
  params: SendEngageMonsterEventParams
) => {
  sendGAEvent("event", "engage_monster", params);
};

export const sendRegisterAccountEvent = () => {
  sendGAEvent("event", "register_account");
};

export const sendSubmitMonsterEvent = (
  params: SendSubmitMonsterEventParams
) => {
  sendGAEvent("event", "submit_monster", params);
};

export const sendSubmitMonsterFailedEvent = (
  params: SendSubmitMonsterFailedEventParams
) => {
  sendGAEvent("event", "submit_monster_failed", params);
};
