import {
  CTAButtonType,
  EngangeMonsterActionName,
  MonsterFilterType,
  PageName,
  ViewHomeSection,
} from "@/app/types";
import { sendGAEvent } from "@next/third-parties/google";
import { hasAnalyticsConsent } from "@/lib/consent";

/**
 * Parameter untuk event klik Call To Action (CTA).
 */
type SendClickCTAEventParams = {
  cta_type: CTAButtonType;
  source: PageName;
};

/**
 * Parameter untuk event melihat section di beranda.
 */
type SendViewHomeSectionEventParams = {
  section: ViewHomeSection;
};

/**
 * Parameter untuk event pencarian monster.
 */
type SendSearchMonsterEventParams = {
  keyword: string;
  keyword_length: number;
  has_result: boolean;
};

/**
 * Parameter untuk event penerapan filter.
 */
type SendApplyFilterEventParams = {
  page: PageName;
  filter_type: MonsterFilterType;
  filter_value: string;
};

/**
 * Parameter untuk event pemilihan monster dari list.
 */
type SendSelectMonsterEventParams = {
  monster_number: string;
  monster_name: string;
  source: PageName;
};

/**
 * Parameter untuk event melihat detail monster.
 */
type SendViewMonsterDetailEventParams = {
  monster_number: string;
  monster_name: string;
};

/**
 * Parameter untuk event interaksi dengan monster (like, bookmark, share).
 */
type SendEngageMonsterEventParams = {
  action: EngangeMonsterActionName;
  monster_number: string;
};

/**
 * Parameter untuk event submit monster (kontribusi user).
 */
type SendSubmitMonsterEventParams = {
  monster_number: string;
  monster_name: string;
};

/**
 * Parameter untuk event kegagalan submit monster.
 */
type SendSubmitMonsterFailedEventParams = {
  reason: /* "image_too_large" | "invalid_format" | "timeout" | */ string;
};

type SendEventParams =
  | SendClickCTAEventParams
  | SendViewHomeSectionEventParams
  | SendSearchMonsterEventParams
  | SendApplyFilterEventParams
  | SendSelectMonsterEventParams
  | SendViewMonsterDetailEventParams
  | SendEngageMonsterEventParams
  | SendSubmitMonsterEventParams
  | SendSubmitMonsterFailedEventParams;

const sendEvent = (eventName: string, params: SendEventParams) => {
  if (process.env.NEXT_PUBLIC_APP_ENV !== "production") {
    console.log(
      "GA event won't be triggered on development and testing environment",
    );
    console.log("Current environment:", process.env.NEXT_PUBLIC_APP_ENV);
    return;
  }
  // Event dibuang (tidak diantrekan) jika pengunjung belum/tidak menyetujui cookie.
  if (!hasAnalyticsConsent()) return;
  sendGAEvent("event", eventName, params);
};

/**
 * Mengirim event klik CTA ke Google Analytics.
 * @param {SendClickCTAEventParams} params - Detail tipe CTA dan sumber halaman.
 */
export const sendClickCTAEvent = (params: SendClickCTAEventParams) => {
  sendEvent("click_cta", params);
};

/**
 * Mengirim event tracking view per section di halaman Home.
 * @param {SendViewHomeSectionEventParams} params - Identifikasi section yang dilihat.
 */
export const sendViewHomeSectionEvent = (
  params: SendViewHomeSectionEventParams,
) => {
  sendEvent("view_home_section", params);
};

/**
 * Mengirim event pencarian monster.
 * @param {SendSearchMonsterEventParams} params - Keyword, panjang kata, dan status hasil pencarian.
 */
export const sendSearchMonsterEvent = (
  params: SendSearchMonsterEventParams,
) => {
  sendEvent("search_monster", params);
};

/**
 * Mengirim event saat filter atau pengurutan diterapkan.
 * @param {SendApplyFilterEventParams} params - Lokasi halaman, tipe filter, dan nilai yang dipilih.
 */
export const sendApplyFilterEvent = (params: SendApplyFilterEventParams) => {
  sendEvent("apply_filter", params);
};

/**
 * Mengirim event saat user memilih monster dari daftar/swiper.
 * @param {SendSelectMonsterEventParams} params - ID monster, nama, dan sumber klik.
 */
export const sendSelectMonsterEvent = (
  params: SendSelectMonsterEventParams,
) => {
  sendEvent("select_monster", params);
};

/**
 * Mengirim event saat halaman detail monster dibuka.
 * @param {SendViewMonsterDetailEventParams} params - ID dan nama monster.
 */
export const sendViewMonsterDetailEvent = (
  params: SendViewMonsterDetailEventParams,
) => {
  sendEvent("view_monster_detail", params);
};

/**
 * Mengirim event interaksi user terhadap monster (like/bookmark/share).
 * @param {SendEngageMonsterEventParams} params - Jenis aksi dan ID monster.
 */
export const sendEngageMonsterEvent = (
  params: SendEngageMonsterEventParams,
) => {
  sendEvent("engage_monster", params);
};

/**
 * Mengirim event saat user berhasil mendaftarkan akun.
 */
export const sendRegisterAccountEvent = () => {
  // sendEvent("register_account");
};

/**
 * Mengirim event saat user mengirimkan (submit) monster baru.
 * @param {SendSubmitMonsterEventParams} params - ID dan nama monster yang disubmit.
 */
export const sendSubmitMonsterEvent = (
  params: SendSubmitMonsterEventParams,
) => {
  sendEvent("submit_monster", params);
};

/**
 * Mengirim event saat proses submit monster gagal.
 * @param {SendSubmitMonsterFailedEventParams} params - Alasan kegagalan.
 */
export const sendSubmitMonsterFailedEvent = (
  params: SendSubmitMonsterFailedEventParams,
) => {
  sendEvent("submit_monster_failed", params);
};
