import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Fact {
    id: bigint;
    title: string;
    body: string;
    imageUrl: string;
    category: string;
}
export interface backendInterface {
    getAllFacts(): Promise<Array<Fact>>;
    getFactOfTheDay(): Promise<Fact>;
    getFactsByCategory(category: string): Promise<Array<Fact>>;
    getRandomFact(): Promise<Fact>;
}
