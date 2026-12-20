export interface WorkStage {
    label: string;
    text: string;
    stage: string;
}

export interface WorkCase {
    caseLabel: string;
    year: number;
    title: string;
    stages: WorkStage[];
    tags: string[];
}
