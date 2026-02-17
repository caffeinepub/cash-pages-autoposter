import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface CashPageView {
    id: LinkId;
    url: string;
    weight: bigint;
    pageLabel: string;
    successCount: bigint;
}
export type LinkId = bigint;
export interface backendInterface {
    addCashPage(url: string, pageLabel: string, weight: bigint): Promise<LinkId>;
    deleteCashPage(id: LinkId): Promise<void>;
    generateMostEffectivePostDraft(text: string): Promise<string>;
    generatePostDraft(text: string, index: bigint): Promise<string>;
    getMostEffectiveCashPage(): Promise<CashPageView>;
    getWeightedRandomCashPage(index: bigint): Promise<CashPageView>;
    incrementSuccessCount(id: LinkId): Promise<CashPageView>;
    listCashPages(): Promise<Array<CashPageView>>;
    seedCashPages(urls: Array<[string, string]>): Promise<void>;
    updatePageLabel(id: LinkId, newPageLabel: string): Promise<void>;
    updateWeight(id: LinkId, newWeight: bigint): Promise<void>;
}
