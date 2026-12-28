import { CreateUserData, GetMyProjectsData, UpdateJobPostingData, UpdateJobPostingVariables, ListAllJobPostingsData } from '../';
import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise} from '@angular/fire/data-connect';
import { CreateQueryResult, CreateMutationResult} from '@tanstack/angular-query-experimental';
import { CreateDataConnectQueryResult, CreateDataConnectQueryOptions, CreateDataConnectMutationResult, DataConnectMutationOptionsUndefinedMutationFn } from '@tanstack-query-firebase/angular/data-connect';
import { FirebaseError } from 'firebase/app';
import { Injector } from '@angular/core';

type CreateUserOptions = DataConnectMutationOptionsUndefinedMutationFn<CreateUserData, FirebaseError, undefined>;
export function injectCreateUser(options?: CreateUserOptions, injector?: Injector): CreateDataConnectMutationResult<CreateUserData, undefined, >;

export type GetMyProjectsOptions = () => Omit<CreateDataConnectQueryOptions<GetMyProjectsData, undefined>, 'queryFn'>;
export function injectGetMyProjects(options?: GetMyProjectsOptions, injector?: Injector): CreateDataConnectQueryResult<GetMyProjectsData, undefined>;

type UpdateJobPostingOptions = DataConnectMutationOptionsUndefinedMutationFn<UpdateJobPostingData, FirebaseError, UpdateJobPostingVariables>;
export function injectUpdateJobPosting(options?: UpdateJobPostingOptions, injector?: Injector): CreateDataConnectMutationResult<UpdateJobPostingData, UpdateJobPostingVariables, UpdateJobPostingVariables>;

export type ListAllJobPostingsOptions = () => Omit<CreateDataConnectQueryOptions<ListAllJobPostingsData, undefined>, 'queryFn'>;
export function injectListAllJobPostings(options?: ListAllJobPostingsOptions, injector?: Injector): CreateDataConnectQueryResult<ListAllJobPostingsData, undefined>;
