export interface WorkStage {
    label: string;
    text: string;
    stage: string;
}

export interface WorkCase {
    caseLabel: string;
    year: number;
    title: string;
    cover: string;
    stages: WorkStage[];
    tags: string[];
}
