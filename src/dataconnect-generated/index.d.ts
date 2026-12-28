import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface CreateUserData {
  user_insert: User_Key;
}

export interface Education_Key {
  id: UUIDString;
  __typename?: 'Education_Key';
}

export interface Experience_Key {
  id: UUIDString;
  __typename?: 'Experience_Key';
}

export interface GetMyProjectsData {
  projects: ({
    id: UUIDString;
    title: string;
    description: string;
  } & Project_Key)[];
}

export interface JobPosting_Key {
  id: UUIDString;
  __typename?: 'JobPosting_Key';
}

export interface ListAllJobPostingsData {
  jobPostings: ({
    id: UUIDString;
    title: string;
    companyName: string;
    location: string;
  } & JobPosting_Key)[];
}

export interface Project_Key {
  id: UUIDString;
  __typename?: 'Project_Key';
}

export interface Skill_Key {
  id: UUIDString;
  __typename?: 'Skill_Key';
}

export interface UpdateJobPostingData {
  jobPosting_update?: JobPosting_Key | null;
}

export interface UpdateJobPostingVariables {
  id: UUIDString;
  description: string;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateUserData, undefined>;
  operationName: string;
}
export const createUserRef: CreateUserRef;

export function createUser(): MutationPromise<CreateUserData, undefined>;
export function createUser(dc: DataConnect): MutationPromise<CreateUserData, undefined>;

interface GetMyProjectsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetMyProjectsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetMyProjectsData, undefined>;
  operationName: string;
}
export const getMyProjectsRef: GetMyProjectsRef;

export function getMyProjects(): QueryPromise<GetMyProjectsData, undefined>;
export function getMyProjects(dc: DataConnect): QueryPromise<GetMyProjectsData, undefined>;

interface UpdateJobPostingRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateJobPostingVariables): MutationRef<UpdateJobPostingData, UpdateJobPostingVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateJobPostingVariables): MutationRef<UpdateJobPostingData, UpdateJobPostingVariables>;
  operationName: string;
}
export const updateJobPostingRef: UpdateJobPostingRef;

export function updateJobPosting(vars: UpdateJobPostingVariables): MutationPromise<UpdateJobPostingData, UpdateJobPostingVariables>;
export function updateJobPosting(dc: DataConnect, vars: UpdateJobPostingVariables): MutationPromise<UpdateJobPostingData, UpdateJobPostingVariables>;

interface ListAllJobPostingsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAllJobPostingsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListAllJobPostingsData, undefined>;
  operationName: string;
}
export const listAllJobPostingsRef: ListAllJobPostingsRef;

export function listAllJobPostings(): QueryPromise<ListAllJobPostingsData, undefined>;
export function listAllJobPostings(dc: DataConnect): QueryPromise<ListAllJobPostingsData, undefined>;

