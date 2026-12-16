// ===== packages/workit-bpm-client/lib/src/bpmClient.d.ts
import { Client as CamundaExternalClient } from 'camunda-external-task-client-js';
export { CamundaExternalClient };
// ===== packages/workit-bpm-client/lib/src/bpmLogger.d.ts
import { logger as camundaLogger } from 'camunda-external-task-client-js';
export { camundaLogger };
// ===== packages/workit-bpm-client/lib/src/camundaBpmClient.d.ts
import { ICamundaClient, ICamundaConfig, ICamundaService, IClient, ICreateWorkflowInstance, ICreateWorkflowInstanceResponse, IDeployWorkflowResponse, IMessage, IPagination, IPaginationOptions, IPublishMessage, IUpdateWorkflowRetry, IUpdateWorkflowVariables, IWorkflow, IWorkflowClient, IWorkflowDefinition, IWorkflowDefinitionRequest, IWorkflowOptions } from '@villedemontreal/workit-types';
export declare class CamundaBpmClient implements IClient<ICamundaService>, IWorkflowClient {
    private static _getWorkflowParams;
    private readonly _client;
    private _topicSubscription;
    private readonly _config;
    private readonly _repo;
    private _pollRequestInFlight;
    private _nextPollDueAt;
    private _pollingStarted;
    private readonly _drainableClient;
    private _unsubscribeInFlight;
    constructor(config: ICamundaConfig, client: ICamundaClient);
    subscribe(onMessageReceived: (message: IMessage, service: ICamundaService) => Promise<void>): Promise<void>;
    unsubscribe(): Promise<void>;
    private _stopAndDrain;
    deployWorkflow(absPath: string): Promise<IDeployWorkflowResponse>;
    getWorkflows(options?: Partial<IWorkflowOptions & IPaginationOptions>): Promise<IPagination<IWorkflow>>;
    getWorkflow(payload: IWorkflowDefinitionRequest): Promise<IWorkflowDefinition>;
    updateVariables<T = any>(model: IUpdateWorkflowVariables<Partial<T>>): Promise<void>;
    updateJobRetries({ jobKey, retries }: IUpdateWorkflowRetry): Promise<void>;
    publishMessage<T, K>(payload: IPublishMessage<T, K>): Promise<void>;
    createWorkflowInstance<T>(model: ICreateWorkflowInstance<T>): Promise<ICreateWorkflowInstanceResponse>;
    cancelWorkflowInstance(instanceId: string): Promise<void>;
    resolveIncident(incidentKey: string): Promise<void>;
    private _startSubscriber;
    private _asDrainableClient;
    private _observePolling;
    private _waitForDrain;
    private get _pollInterval();
    private _hasBpmnProcessId;
    private _getLogger;
}
// ===== packages/workit-bpm-client/lib/src/camundaMapperProperties.d.ts
import { IVariablePayload, IWorkflowProps } from '@villedemontreal/workit-types';
export declare class CamundaMapperProperties {
    static map(task: IVariablePayload): IWorkflowProps;
    static unmap(props: IWorkflowProps): IVariablePayload;
    private static _getMeta;
    private static _getCustomHeaders;
}
// ===== packages/workit-bpm-client/lib/src/camundaMessage.d.ts
import { ICamundaService, IMessage, IVariablePayload, IVariables, IWorkflowProps } from '@villedemontreal/workit-types';
export declare class CamundaMessage {
    static wrap(payload: {
        task: IVariablePayload;
        taskService: any;
    }): [IMessage, ICamundaService];
    static unwrap(message: IMessage<unknown, IWorkflowProps<unknown>>): IVariables;
    private static _setCustomHeaders;
}
// ===== packages/workit-bpm-client/lib/src/config/constants/identifiers.d.ts
export declare const SERVICE_IDENTIFIER: {
    /**
     * Bind auth info for your Camunda server
     * Check tests for more info
     */
    camunda_oauth_info: symbol;
    /**
     * Bind the Camunda repository that standard REST API
     */
    camunda_repository: symbol;
    /**
     * Bind the Camunda service that use the camunda_repository service identifier
     */
    camunda_service: symbol;
    /**
     * Bind the Generic Camunda client you want to use
     */
    camunda_client: symbol;
    /**
     * Bind the Camunda BPMN Workflow Engine client you want to use (for external tasks)
     */
    camunda_external_client: symbol;
    /**
     * Bind the Camunda BPMN Workflow Engine configuration
     */
    camunda_external_config: symbol;
    /**
     * Bind your own config for Camunda system
     */
    camunda_config: symbol;
    logger: symbol;
    failure_strategy: symbol;
    success_strategy: symbol;
    process_handler: symbol;
    process_handler_config: symbol;
    worker: symbol;
    tracer: symbol;
    tracer_propagator: symbol;
};
// ===== packages/workit-bpm-client/lib/src/config/container.d.ts
export {};
// ===== packages/workit-bpm-client/lib/src/index.d.ts
import './config/container';
export * from './config/constants/identifiers';
export * from './bpmClient';
export * from './bpmLogger';
export * from './camundaBpmClient';
export * from './camundaMapperProperties';
export * from './logger';
export * from './camundaMessage';
export * from './utils/utils';
export * from './variables';
// ===== packages/workit-bpm-client/lib/src/logger.d.ts
export declare const logger: ((client: any) => void) & {
    success: (message: string | {}) => boolean;
    error: (message: string | {}) => boolean;
};
// ===== packages/workit-bpm-client/lib/src/repositories/camundaRepository.d.ts
import { IBpmn, IBpmnDeployResponse, ICamundaBpmCreateInstanceResponse, ICamundaConfig, ICamundaRepository, IHttpResponse, IIncident, IProcessDefinition, IProcessXmlDefinition } from '@villedemontreal/workit-types';
import 'reflect-metadata';
export declare class CamundaRepository implements ICamundaRepository {
    private static _getworkflowInstanceUrl;
    private static _setStaticHeaders;
    private readonly _request;
    private readonly _headers;
    private readonly _configs;
    constructor(configs: ICamundaConfig);
    deployWorkflow(deployName: string, absPath: string): Promise<IHttpResponse<IBpmnDeployResponse>>;
    getWorkflows(options?: {
        params: {};
    }): Promise<IHttpResponse<IBpmn[]>>;
    getWorkflowCount(options?: {
        params: {};
    }): Promise<IHttpResponse<{
        count: number;
    }>>;
    createWorkflowInstance<T = any>(idOrKey: string, variables: T): Promise<IHttpResponse<ICamundaBpmCreateInstanceResponse>>;
    /**
     * Message can be correlated to a message start event or an intermediate message catching event.
     */
    publishMessage<T = any, K = any>({ messageName, processInstanceId, variables, correlationKeys, }: {
        messageName: string;
        processInstanceId: string;
        variables: T;
        correlationKeys: K;
    }): Promise<void>;
    cancelWorkflowInstance(id: string): Promise<void>;
    getIncident(incidentKey: string): Promise<IIncident>;
    resolveIncident(incidentKey: string): Promise<void>;
    getWorkflow(idOrKey: string): Promise<IProcessDefinition & IProcessXmlDefinition>;
    updateJobRetries(id: string, retries: number): Promise<IHttpResponse<void>>;
    updateVariables<T = any>(processInstanceId: string, variables: T, local?: boolean): Promise<IHttpResponse<void>>;
}
// ===== packages/workit-bpm-client/lib/src/utils/paginationUtils.d.ts
import { IPaginationOptions, IPaging, IWorkflowOptions } from '@villedemontreal/workit-types';
export declare class PaginationUtils {
    static setCamundaBpmPaginationParams<T = any>(params: T, options?: Partial<IWorkflowOptions & IPaginationOptions>): T;
    static getPagingFromOptions(totalCount: number, options?: any & IPaginationOptions): IPaging;
    private static _DEFAULT_SIZE_ITEMS;
}
// ===== packages/workit-bpm-client/lib/src/utils/utils.d.ts
import { ICamundaConfig, IReadOnlyVariables, IVariables } from '@villedemontreal/workit-types';
export declare class Utils {
    static assign(target: IVariables, object: {
        [s: string]: unknown;
    } | ArrayLike<unknown>): IVariables;
    /**
     * Not a deep copy
     */
    static copyVariables(variables: IVariables | IReadOnlyVariables): IVariables;
    /**
     * Helper for building config with default settings
     *
     * @static
     * @param {ICamundaConfig} [config]
     * @returns {ICamundaConfig}
     * @memberof Utils
     */
    static buildConfig(config?: ICamundaConfig): ICamundaConfig;
    static serializeVariable({ typedValue, }: {
        typedValue: {
            value?: any;
            type: string;
            valueInfo?: unknown;
            [custom: string]: any;
        };
    }): {
        value: any;
        type: string;
        valueInfo?: unknown;
    };
    static getVariableType: (variable: any) => any;
    static serializeVariables<T = any>(variables: T, local?: boolean): {
        [custom: string]: {
            type: string;
            value?: string | number | boolean;
            valueInfo: {};
            local: boolean;
        };
    } | undefined;
    static defaultInterceptors(): any;
    static getLogger(): Function | Function[] | undefined;
}
// ===== packages/workit-bpm-client/lib/src/variables.d.ts
import { Variables } from 'camunda-external-task-client-js';
export { Variables };
// ===== packages/workit-core/lib/src/IoC.d.ts
import { IIoC } from '@villedemontreal/workit-types';
import { Container } from 'inversify';
export { Container };
/**
 * Useful IOC (Inversion Of Control)
 * CORE identifier (aka name param in static method) use the following enum: SERVICE_IDENTIFIER
 */
export declare class IOC implements IIoC {
    static charSplit: string;
    private readonly _container;
    constructor(container: Container);
    /**
     * return false if there is nothing to unbind
     */
    unbind(name: string | symbol): boolean;
    isServiceBound(serviceIdentifier: symbol | string, name?: string): boolean;
    /**
     * Bind your Class to a SERVICE_IDENTIFIER
     *
     * @param {*} ctor Constructor
     * @param {(string | symbol)} serviceIdentifier
     * @param {((symbol | string)[])} [dependencies]
     * @param {(string | symbol | null)} [named]
     * @param {boolean} [singletonMode=true] default true.
     */
    bindTo(ctor: new (...args: any[]) => unknown, serviceIdentifier: string | symbol, dependencies?: (symbol | string)[], named?: string | symbol | null, singletonMode?: boolean): void;
    bindToAsDefault(ctor: new (...args: any[]) => unknown, serviceIdentifier: string | symbol, dependencies?: (symbol | string)[]): void;
    bindToObject(obj: any, serviceIdentifier: symbol | string, named?: string): void;
    /**
     * @deprecated
     * Bind your Class to a SERVICE_IDENTIFIER
     * This method doesn't support dependencies
     * @template T
     * @param {string} serviceIdentifier
     * @param {*} ctor contstructor
     * @param {string} targetNamed
     * @param {boolean} [singletonMode=true] default true
     * @memberof IoC
     */
    bind<T = any>(serviceIdentifier: string, ctor: new (...args: any[]) => T, targetNamed: string, singletonMode?: boolean): void;
    get<T>(serviceIdentifier: symbol | string, named?: string | symbol): T;
    /**
     * Useful for getting task instance for a specific workflow.
     * It can check if there is a task for a specific workflow version or it will rollback to the serviceIdentifier if nothing is boundNamed.
     * Otherwise it will throw an error
     */
    getTask<T = any>(serviceIdentifier: symbol | string, workflow?: {
        bpmnProcessId: string;
        version?: number;
    }): T;
    bindTask(ctor: new (...args: any[]) => unknown, serviceIdentifier: string | symbol, workflow: {
        bpmnProcessId: string;
        version?: number;
    }, dependencies?: (symbol | string)[], singletonMode?: boolean): void;
    getWorkflowNamed(workflow: {
        bpmnProcessId: string;
        version?: number;
    }): string;
    /**
     * Warning: You should not use this or you know what you are doing.
     * Container is exposed for avoiding to block developpers.
     * Container is Inversify Object.
     * If you need to use it, please create a ticket on Github and describe your use case.
     * @memberof IoC
     */
    getContainer(): Container;
    /**
     * Seems Hacky, we should look to use inversify factory in order to inject config and then override.
     *
     */
    private static _overrideConfig;
    private static _inject;
    private static _validateWorkflow;
}
// ===== packages/workit-core/lib/src/common/noopLogger.d.ts
import { ILogger } from '@villedemontreal/workit-types';
/** No-op implementation of ILogger */
export declare class NoopLogger implements ILogger {
    debug(message: string, ...args: unknown[]): void;
    error(message: string, ...args: unknown[]): void;
    warn(message: string, ...args: unknown[]): void;
    info(message: string, ...args: unknown[]): void;
}
export declare const NOOP_LOGGER: NoopLogger;
// ===== packages/workit-core/lib/src/config/constants/identifiers.d.ts
export declare const SERVICE_IDENTIFIER: {
    /**
     * You can bind your own logger.
     */
    logger: symbol;
    /**
     * You can bind your own strategy by implmenting IFailureStrategy interface.
     */
    failure_strategy: symbol;
    /**
     * You can bind your own strategy by implementing ISuccessStrategy interface.
     */
    success_strategy: symbol;
    /**
     * You can bind your own process handler by implementing IProcessHandler interface.
     * Default is provided.
     */
    process_handler: symbol;
    /**
     * Config to pass to the process handler
     */
    process_handler_config: symbol;
    /**
     * You can get a new worker by using IoC
     * e.g IoC.get<Worker>(SERVICE_IDENTIFIER.worker);
     */
    worker: symbol;
    /**
     * Pass your custom tracer or [NodeTracer](https://github.com/open-telemetry/opentelemetry-js/blob/master/packages/opentelemetry-node/src/NodeTracer.ts#L25) in order to trace operations in your worker.
     * `NodeTracer` must be bound in the IoC defaul is a [NoopTracer](https://github.com/open-telemetry/opentelemetry-js/blob/master/packages/opentelemetry-api/src/trace/NoopTracer.ts#L25)
     */
    tracer: symbol;
    /**
     * Pass your custom propagator in order to get traceId from Camunda platform.
     * "TracerPropagator" must be bound in the IoC defaul is a NoopTracerPropagator
     */
    tracer_propagator: symbol;
};
// ===== packages/workit-core/lib/src/config/constants/index.d.ts
export declare class Constants {
    private static _instance;
    private _envs;
    private constructor();
    /**
     * Singleton
     * @readonly
     * @static
     * @type {Constants}
     * @memberof Constants
     */
    static get instance(): Readonly<Constants>;
    /**
     * Known environment types
     * @readonly
     * @memberof Constants
     */
    get envs(): {
        dev: string;
        accept: string;
        prod: string;
    };
}
export declare const constants: Readonly<Constants>;
// ===== packages/workit-core/lib/src/config/container.d.ts
import { Container } from 'inversify';
import { IOC } from '../IoC';
declare const kernel: Container;
declare const container: Container;
declare const IoC: IOC;
export { kernel, container, IoC };
// ===== packages/workit-core/lib/src/index.d.ts
export * from './config/container';
export * from './config/constants/identifiers';
export * from './config/constants';
export * from './common/noopLogger';
export * from './processHandler/simpleCamundaProcessHandler';
export * from './interceptors';
export * from './specs/taskBase';
export * from './strategies/FailureStrategySimple';
export * from './strategies/SuccessStrategySimple';
export * from './IoC';
export * from './worker';
export * from './plugin';
export * from './utils/utils';
// ===== packages/workit-core/lib/src/interceptors.d.ts
import { IMessage, Interceptor } from '@villedemontreal/workit-types';
export declare class Interceptors {
    static sanitize: (interceptors: Interceptor | Interceptor[] | undefined) => Interceptor[] | undefined;
    /**
     * It will execute all interceptors concurrently (limited by INTERCEPTOR_ASYNC_LIMIT env, default 3)
     * body message will be untouched
     * properties will be merged from all returned messages
     */
    static execute<T extends IMessage>(interceptors: Interceptor | Interceptor[] | undefined, message: T): Promise<T>;
    private static _internalExecute;
    private static _validateMessage;
}
// ===== packages/workit-core/lib/src/plugin/basePlugin.d.ts
import { IIoC, ILogger, IPlugin, IPluginConfig } from '@villedemontreal/workit-types';
export declare abstract class BasePlugin implements IPlugin {
    protected readonly packageName: string;
    supportedVersions?: string[];
    abstract readonly moduleName: string;
    readonly version?: string;
    protected _ioc: IIoC;
    protected _logger: ILogger;
    protected _config: IPluginConfig;
    constructor(packageName: string);
    enable(ioc: IIoC, logger: ILogger, config?: IPluginConfig): void;
    disable(): void;
    protected abstract bind(): void;
    protected abstract unbind(): void;
}
// ===== packages/workit-core/lib/src/plugin/index.d.ts
export * from './basePlugin';
export * from './pluginLoader';
// ===== packages/workit-core/lib/src/plugin/pluginLoader.d.ts
import { IIoC, ILogger, IPlugins } from '@villedemontreal/workit-types';
/**
 * The PluginLoader class can load instrumentation plugins that use a patch
 * mechanism to enable automatic tracing for specific target modules.
 */
export declare class PluginLoader {
    readonly ioc: IIoC;
    readonly logger: ILogger;
    /** A list of loaded plugins. */
    private _plugins;
    /**
     * A field that tracks whether the plugin has been loaded
     * for the first time, as well as whether the plugin is activated or not.
     */
    private _hookState;
    /** Constructs a new PluginLoader instance. */
    constructor(ioc: IIoC, logger: ILogger);
    /**
     * Loads a list of plugins. Each plugin module should implement the core
     * {@link Plugin} interface and export an instance named as 'plugin'.
     * @param Plugins an object whose keys are plugin names and whose
     *     {@link PluginConfig} values indicate several configuration options.
     */
    load(plugins: IPlugins): void;
    /** Unloads plugins. */
    unload(): void;
}
/**
 * Adds a search path for plugin modules. Intended for testing purposes only.
 * @param searchPath The path to add.
 */
export declare function searchPathForTest(searchPath: string): void;
// ===== packages/workit-core/lib/src/processHandler/simpleCamundaProcessHandler.d.ts
import { Tracer } from '@opentelemetry/api';
import { ICamundaService, IFailureStrategy, IMessage, IProcessHandler, IProcessHandlerConfig, ISuccessStrategy, ITracerPropagator, IWorkflowProps } from '@villedemontreal/workit-types';
import { EventEmitter } from 'events';
import 'reflect-metadata';
export declare class SCProcessHandler<T = any, K extends IWorkflowProps = IWorkflowProps> extends EventEmitter implements IProcessHandler {
    protected readonly _config: Partial<IProcessHandlerConfig>;
    protected readonly _success: ISuccessStrategy<ICamundaService>;
    protected readonly _failure: IFailureStrategy<ICamundaService>;
    protected readonly _propagation: ITracerPropagator;
    protected readonly _tracer: Tracer;
    constructor(successStrategy: ISuccessStrategy<ICamundaService>, failureStrategy: IFailureStrategy<ICamundaService>, tracer: Tracer, config?: IProcessHandlerConfig);
    /**
     * Camunda Process Handler
     * T = message.body type
     * K = message.properties.customHeaders type
     */
    handle: (message: IMessage<T, K>, service: ICamundaService) => Promise<void>;
    private _otHandle;
    private _handler;
}
// ===== packages/workit-core/lib/src/specs/taskBase.d.ts
import { IMessage, ITask } from '@villedemontreal/workit-types';
import 'reflect-metadata';
export declare abstract class TaskBase<I> implements ITask<I> {
    get name(): string;
    /**
     * All your business logic related to the task should be executed here.
     * A task tends to be a controller, so you can inject services among other things in the ctor
     */
    abstract execute(model: I): Promise<IMessage>;
}
// ===== packages/workit-core/lib/src/strategies/FailureStrategySimple.d.ts
import { ICamundaService, IFailureStrategy, ILogger, IMessage, IWorkflowProps } from '@villedemontreal/workit-types';
import 'reflect-metadata';
export declare class FailureStrategySimple implements IFailureStrategy<ICamundaService> {
    private readonly _logger;
    constructor(logger?: ILogger);
    handle<T extends Error>(error: T, message: IMessage<unknown, IWorkflowProps>, service: ICamundaService): Promise<void>;
}
// ===== packages/workit-core/lib/src/strategies/SuccessStrategySimple.d.ts
import { ICamundaService, IMessage, ISuccessStrategy } from '@villedemontreal/workit-types';
import 'reflect-metadata';
export declare class SuccessStrategySimple implements ISuccessStrategy<ICamundaService> {
    handle(message: IMessage, service: ICamundaService): Promise<void>;
}
// ===== packages/workit-core/lib/src/tracer/noopTracerPropagator.d.ts
import { Context } from '@opentelemetry/api';
import { IMessageBase, ITracerPropagator } from '@villedemontreal/workit-types';
export declare class NoopTracerPropagator implements ITracerPropagator {
    extractFromMessage(message: IMessageBase<{
        requestInfo: unknown;
    }>): Context | undefined;
}
// ===== packages/workit-core/lib/src/utils/concat.d.ts
export declare const concatPath: (path: string, property: string | number | symbol) => string;
// ===== packages/workit-core/lib/src/utils/isPrimitive.d.ts
export declare const isPrimitive: (value: any) => boolean;
// ===== packages/workit-core/lib/src/utils/utils.d.ts
export declare const isFunction: (f: any) => boolean;
export declare const isObject: (o: any) => boolean;
/**
 * Applied test function on each element on the array and ANDs the results
 */
export declare const andArrayWith: <T = unknown>(arr: T[], test: (param: T) => boolean) => boolean;
/**
 * Checks if parameter is an array of functions
 */
export declare const isArrayOfFunctions: (a: any) => boolean;
export declare const isEmptyArray: (a: any) => boolean;
export declare function parseCommaSeparatedBaggage(baggage: any, values: string): void;
// ===== packages/workit-core/lib/src/worker.d.ts
import { IClient, IProcess, IProcessHandler } from '@villedemontreal/workit-types';
import { EventEmitter } from 'events';
import 'reflect-metadata';
export declare class Worker extends EventEmitter implements IProcess {
    protected readonly _processHandler: IProcessHandler;
    protected readonly _client: IClient;
    constructor(client: IClient, processHandler: IProcessHandler);
    start(): void;
    run(): Promise<void>;
    stop(): Promise<void>;
    getProcessHandler(): IProcessHandler;
}
// ===== packages/workit-stepfunction-client/lib/src/config/constants/identifiers.d.ts
export declare const SERVICE_IDENTIFIER: {
    /**
     * Bind the Camunda repository
     */
    camunda_repository: symbol;
    /**
     * Bind the Step function repository
     */
    stepfunction_repository: symbol;
    /**
     * Bind the Generic client you want to use
     */
    camunda_client: symbol;
    /**
     * Bind the SQS configuration
     */
    sqs_config: symbol;
    /**
     * Bind your own step function configuration
     */
    stepfunction_config: symbol;
    logger: symbol;
    failure_strategy: symbol;
    success_strategy: symbol;
    process_handler: symbol;
    process_handler_config: symbol;
    worker: symbol;
    tracer: symbol;
    tracer_propagator: symbol;
};
// ===== packages/workit-stepfunction-client/lib/src/config/constants/params.d.ts
export declare const MAX_ERROR_CAUSE_LENGTH: number;
export declare const MAX_PAYLOAD_LENGTH: number;
export declare const MAX_ERROR_CODE_LENGTH: number;
export declare const DISABLE_DATETIME_REVIVER: boolean;
// ===== packages/workit-stepfunction-client/lib/src/config/container.d.ts
export {};
// ===== packages/workit-stepfunction-client/lib/src/index.d.ts
import './config/container';
export * from './config/constants/identifiers';
export * from './sfnClient';
export * from './sfnSQSClient';
export * from './sfnMessage';
// ===== packages/workit-stepfunction-client/lib/src/repositories/stepFunctionRepository.d.ts
import { IMessage, IStepFunctionClientConfig } from '@villedemontreal/workit-types';
import { CreateStateMachineCommandInput, CreateStateMachineCommandOutput, StartExecutionCommandInput, StartExecutionCommandOutput, SendTaskSuccessCommandOutput, SendTaskFailureCommandOutput, SendTaskHeartbeatCommandOutput } from '@aws-sdk/client-sfn';
export declare class StepFunctionRepository {
    private readonly _config;
    private readonly _client;
    constructor(config: IStepFunctionClientConfig);
    deployWorkflow(absPath: string, override?: CreateStateMachineCommandInput): Promise<CreateStateMachineCommandOutput>;
    startExecution<T>(model: StartExecutionCommandInput): Promise<StartExecutionCommandOutput>;
    sendTaskSuccess(message: IMessage): Promise<SendTaskSuccessCommandOutput>;
    sendTaskFailure(error: NodeJS.ErrnoException, message: IMessage): Promise<SendTaskFailureCommandOutput>;
    sendTaskHeartbeat(message: IMessage): Promise<SendTaskHeartbeatCommandOutput>;
}
// ===== packages/workit-stepfunction-client/lib/src/sfnClient.d.ts
import { SFNClient as StepFunctionClient } from '@aws-sdk/client-sfn';
export { StepFunctionClient };
// ===== packages/workit-stepfunction-client/lib/src/sfnMessage.d.ts
import { ICamundaService, IMessage } from '@villedemontreal/workit-types';
import { Message } from '@aws-sdk/client-sqs';
import { StepFunctionRepository } from './repositories/stepFunctionRepository';
export declare class SfnMessage {
    static wrap(payload: Message, repo: StepFunctionRepository): [IMessage, ICamundaService];
}
// ===== packages/workit-stepfunction-client/lib/src/sfnSQSClient.d.ts
import { ICamundaConfig, ICamundaService, IClient, ICreateWorkflowInstance, ICreateWorkflowInstanceResponse, IDeployWorkflowResponse, IMessage, IPagination, IPaginationOptions, IPublishMessage, IUpdateWorkflowRetry, IUpdateWorkflowVariables, IWorkflow, IWorkflowClient, IWorkflowDefinition, IWorkflowDefinitionRequest, IWorkflowOptions, IStepFunctionClientConfig } from '@villedemontreal/workit-types';
import { StepFunctionRepository } from './repositories/stepFunctionRepository';
export type IConfig = Partial<ICamundaConfig> & IStepFunctionClientConfig;
export declare class SFnSQSClient implements IClient<ICamundaService>, IWorkflowClient {
    private _topicSubscription;
    private readonly _config;
    private readonly _repo;
    constructor(config: IConfig, repo?: StepFunctionRepository);
    subscribe(onMessageReceived: (message: IMessage, service: ICamundaService) => Promise<void>): Promise<void>;
    unsubscribe(): Promise<void>;
    deployWorkflow(absPath: string, override?: any): Promise<IDeployWorkflowResponse>;
    getWorkflows(options?: Partial<IWorkflowOptions & IPaginationOptions>): Promise<IPagination<IWorkflow>>;
    getWorkflow(payload: IWorkflowDefinitionRequest): Promise<IWorkflowDefinition>;
    updateVariables<T = any>(model: IUpdateWorkflowVariables<Partial<T>>): Promise<void>;
    updateJobRetries({ jobKey, retries }: IUpdateWorkflowRetry): Promise<void>;
    publishMessage<T, K>(payload: IPublishMessage<T, K>): Promise<void>;
    createWorkflowInstance<T>(model: ICreateWorkflowInstance<T>): Promise<ICreateWorkflowInstanceResponse>;
    cancelWorkflowInstance(instanceId: string): Promise<void>;
    resolveIncident(incidentKey: string): Promise<void>;
    private _startSubscriber;
    private _getLogger;
}
// ===== packages/workit-stepfunction-client/lib/src/sfnSqsMapperProperties.d.ts
import { IVariablePayload, IWorkflowProps } from '@villedemontreal/workit-types';
export declare class SfnSqsMapperValidationError extends Error {
    readonly field: string;
    constructor(message: string, field: string);
}
export declare class SfnSqsMapperProperties {
    static map(task: any): IWorkflowProps;
    static unmap(props: IWorkflowProps): IVariablePayload;
    private static _getMeta;
    private static _getCustomHeaders;
}
// ===== packages/workit-stepfunction-client/lib/src/utils/datetime.d.ts
export declare const dateTimeReviver: (key: unknown, value: unknown) => unknown;
// ===== packages/workit-types/lib/src/aws/awsConfig.d.ts
export interface IAwsConfig {
    region: string;
    credentials: IAwsCredentials;
}
export interface IAwsCredentials {
    accessKeyId: string;
    secretAccessKey: string;
}
// ===== packages/workit-types/lib/src/aws/index.d.ts
export * from './awsConfig';
export * from './sqs/sqsConfig';
export * from './stepFunction/stepFunctionConfig';
// ===== packages/workit-types/lib/src/aws/sqs/sqsConfig.d.ts
export interface ISqsConfig {
    queueUrl: string;
    waitTimeSeconds?: number;
    /**
     * By default true, the consumer will NOT treat an empty object or array from either of the handlers as a acknowledgement of no messages and will delete those messages as a result. Set this to false to not always acknowledge all messages no matter the returned value.
     * We let the step function acknowledgement decide to requeue a message or not
     */
    alwaysAcknowledge?: boolean;
}
// ===== packages/workit-types/lib/src/aws/stepFunction/stepFunctionConfig.d.ts
import { IAwsConfig } from '../awsConfig';
import { ISqsConfig } from '../sqs/sqsConfig';
export interface IStepFunctionClientConfig extends ISqsConfig, IAwsConfig {
}
// ===== packages/workit-types/lib/src/camundaBpm/bpmnDeployResponse.d.ts
import { ILink } from './link';
export interface IBpmnDeployResponse {
    links: ILink[];
    id: string;
    name: string;
    source: string;
    deploymentTime: string;
    tenantId?: string;
    deployedProcessDefinitions: IDeployedProcessDefinitions;
    deployedCaseDefinitions?: string;
    deployedDecisionDefinitions?: any;
    deployedDecisionRequirementsDefinitions?: any;
}
export interface IDeployedProcessDefinitions {
    [cusom: string]: IBpmn;
}
export interface IBpmn {
    id: string;
    key: string;
    category: string;
    description?: string;
    name: string;
    version: number;
    resource: string;
    deploymentId: string;
    diagram?: any;
    suspended: boolean;
    tenantId?: string;
    versionTag?: any;
    historyTimeToLive: number;
    startableInTasklist: boolean;
}
// ===== packages/workit-types/lib/src/camundaBpm/camundaBpmCreateInstanceResponse.d.ts
import { ILink } from './link';
export interface ICamundaBpmCreateInstanceResponse {
    links: ILink[];
    id: string;
    definitionId: string;
    businessKey?: string;
    caseInstanceId?: string;
    ended: boolean;
    suspended: boolean;
    tenantId?: string;
}
// ===== packages/workit-types/lib/src/camundaBpm/camundaClient.d.ts
import { IVariablePayload } from './payload';
import { ITopicSubscription } from './topicSubscription';
export interface ICamundaClient {
    executeTask(task: IVariablePayload): void;
    poll(): void;
    sanitizeOptions(customOptions: any): void;
    start(): void;
    stop(): void;
    subscribe(topic: string, handler: (obj: {
        task: IVariablePayload;
        taskService: any;
    }) => void | Promise<void>): ITopicSubscription;
    subscribe(topic: string, customOptions: any, handler: (obj: any) => void | Promise<void>): ITopicSubscription;
}
// ===== packages/workit-types/lib/src/camundaBpm/camundaConfig.d.ts
import { IPlugins } from '../plugin';
import { ISubscriptionOptions } from './subscriptionOptions';
export interface ICamundaConfig {
    /**
     * Path to the engine api
     */
    baseUrl: string;
    /**
     * The id of the worker on which behalf tasks are fetched. The returned tasks are locked for that worker and can only be completed when providing the same worker id.
     */
    workerId: string;
    /**
     * topic name for which external tasks should be fetched
     */
    topicName: string;
    /**
     * Options about subscription
     * Like filtering what Camunda will send to the worker
     */
    subscriptionOptions?: ISubscriptionOptions;
    /**
     * The default duration to lock the external tasks for in milliseconds.
     */
    lockDuration?: number;
    /**
     * Interval of time to wait before making a new poll.
     *
     */
    interval?: number;
    /**
     * Function(s) that have access to the client instance as soon as it is created and before any polling happens. Check out logger for a better understanding of the usage of middlewares.
     */
    use?: Function | Function[];
    bpmnKey?: string;
    autoPoll?: boolean;
    /**
     * The maximum number of tasks to fetch
     */
    maxTasks?: number;
    /**
     * The Long Polling timeout in milliseconds.
     */
    asyncResponseTimeout?: number;
    interceptors?: Function | Function[];
    /** load librairies containing workflow tasks */
    plugins?: IPlugins;
}
// ===== packages/workit-types/lib/src/camundaBpm/camundaRepository.d.ts
import { IHttpResponse } from '../http/httpResponse';
import { IBpmn, IBpmnDeployResponse } from './bpmnDeployResponse';
import { ICamundaBpmCreateInstanceResponse } from './camundaBpmCreateInstanceResponse';
import { IProcessDefinition } from './processDefinition';
import { IProcessXmlDefinition } from './processXmlDefinition';
export interface ICamundaRepository {
    deployWorkflow(deployName: string, absPath: string): Promise<IHttpResponse<IBpmnDeployResponse>>;
    getWorkflows(options?: {
        params: Record<string, unknown>;
    }): Promise<IHttpResponse<IBpmn[]>>;
    getWorkflowCount(options?: {
        params: Record<string, unknown>;
    }): Promise<IHttpResponse<{
        count: number;
    }>>;
    getWorkflow(idOrKey: string): Promise<IProcessDefinition & IProcessXmlDefinition>;
    updateVariables<T = any>(processInstanceId: string, variables: T): Promise<IHttpResponse<void>>;
    updateJobRetries(id: string, retries: number): Promise<IHttpResponse<void>>;
    createWorkflowInstance<T = any>(idOrKey: string, variables: T): Promise<IHttpResponse<ICamundaBpmCreateInstanceResponse>>;
    publishMessage<T = any, K = any>({ messageName, processInstanceId, variables, correlationKeys, }: {
        messageName: string;
        processInstanceId: string;
        variables: T;
        correlationKeys: K;
    }): Promise<void>;
    resolveIncident(incidentKey: string): Promise<void>;
    cancelWorkflowInstance(id: string): Promise<void>;
}
// ===== packages/workit-types/lib/src/camundaBpm/incident.d.ts
export interface IIncident {
    id: string;
    processDefinitionId: string;
    processInstanceId: string;
    executionId: string;
    incidentTimestamp: string;
    incidentType: string;
    activityId: string;
    causeIncidentId: string;
    rootCauseIncidentId: string;
    configuration: string;
    incidentMessage?: string | null;
    tenantId?: string | null;
    jobDefinitionId?: string | null;
}
// ===== packages/workit-types/lib/src/camundaBpm/index.d.ts
export * from './bpmnDeployResponse';
export * from './camundaClient';
export * from './camundaConfig';
export * from './camundaRepository';
export * from './camundaBpmCreateInstanceResponse';
export * from './incident';
export * from './payload';
export * from './processDefinition';
export * from './processXmlDefinition';
export * from './resolveIncident';
export * from './subscriptionOptions';
export * from './topicSubscription';
export * from './variables';
export * from './link';
// ===== packages/workit-types/lib/src/camundaBpm/link.d.ts
export interface ILink {
    method: string;
    href: string;
    rel: string;
}
// ===== packages/workit-types/lib/src/camundaBpm/payload.d.ts
export interface IVariableObject {
    type: string;
    value: string;
    valueInfo: any;
}
export interface IVariable {
    [custom: string]: any;
}
export interface IVariablePayload {
    activityId: string;
    activityInstanceId: string;
    errorMessage: string | null;
    errorDetails: any;
    executionId: string;
    id: string;
    lockExpirationTime: string;
    processDefinitionId: string;
    processDefinitionKey: string;
    processInstanceId: string;
    retries: number | null;
    suspended: boolean;
    workerId: string;
    topicName: string;
    tenantId: string | null;
    variables: IVariable;
    priority: number;
    businessKey: string | null;
}
// ===== packages/workit-types/lib/src/camundaBpm/processDefinition.d.ts
export interface IProcessDefinition {
    id: string;
    key: string;
    category: string;
    description?: string;
    name: string;
    version: number;
    resource: string;
    deploymentId: string;
    diagram?: any;
    suspended: boolean;
    tenantId?: string;
    versionTag?: any;
    historyTimeToLive: number;
}
// ===== packages/workit-types/lib/src/camundaBpm/processXmlDefinition.d.ts
export interface IProcessXmlDefinition {
    id: string;
    bpmn20Xml: string;
}
// ===== packages/workit-types/lib/src/camundaBpm/resolveIncident.d.ts
export interface IResolveIncident {
    skipCustomListeners: boolean;
    skipIoMappings: boolean;
    instructions: IInstruction[];
}
export interface IInstruction {
    type: string;
    activityId: string;
    [custom: string]: any;
}
// ===== packages/workit-types/lib/src/camundaBpm/subscriptionOptions.d.ts
export interface ISubscriptionOptions<T = unknown> {
    /**
     * Defines a subset of variables available in the handler.
     */
    variables: (keyof T)[];
    /**
     * A value which allows to filter tasks based on process instance business key
     */
    businessKey: string;
    /**
     * A value which allows to filter tasks based on process definition id
     */
    processDefinitionId: string;
    /**
     * A value which allows to filter tasks based on process definition ids
     */
    processDefinitionIdIn: string;
    /**
     * A value which allows to filter tasks based on process definition key
     */
    processDefinitionKey: string;
    /**
     * A value which allows to filter tasks based on process definition keys
     */
    processDefinitionKeyIn: string;
    /**
     * A value which allows to filter tasks based on process definition Version Tag
     */
    processDefinitionVersionTag: string;
    /**
     * A JSON object used for filtering tasks based on process instance variable values. A property name of the object represents a process variable name, while the property value represents the process variable value to filter tasks by.
     */
    processVariables: Partial<T>;
    /**
     * A value which allows to filter tasks based on tenant ids
     */
    withoutTenantId: string;
    /**
     * A value which allows to filter tasks without tenant id
     */
    tenantIdIn: string;
}
// ===== packages/workit-types/lib/src/camundaBpm/topicSubscription.d.ts
export interface ITopicSubscription {
    unsubscribe(): void;
}
// ===== packages/workit-types/lib/src/camundaBpm/variables.d.ts
export interface IVariables extends IReadOnlyVariables {
    set(key: string, value: any): void;
}
export interface IReadOnlyVariables<T = any> {
    get<K = any>(key: keyof T): K;
    getAll(): T;
    [custom: string]: any;
}
// ===== packages/workit-types/lib/src/commons/customHeaders.d.ts
export interface ICustomHeaders {
    [custom: string]: string | Date | number | boolean;
}
// ===== packages/workit-types/lib/src/commons/logLevel.d.ts
export type Loglevel = 'INFO' | 'DEBUG' | 'NONE' | 'ERROR';
// ===== packages/workit-types/lib/src/commons/logger.d.ts
export type LogFunction = (message: string, ...args: unknown[]) => void;
/** Defines a logger interface. */
export interface ILogger {
    error: LogFunction;
    warn: LogFunction;
    info: LogFunction;
    debug: LogFunction;
}
// ===== packages/workit-types/lib/src/commons/pagination.d.ts
import { IPaging } from './paging';
export interface IPagination<T = unknown> {
    paging: IPaging;
    items: T[];
}
// ===== packages/workit-types/lib/src/commons/paginationOptions.d.ts
export interface IPaginationOptions {
    from: number;
    size: number;
}
// ===== packages/workit-types/lib/src/commons/paging.d.ts
export interface IPaging {
    from: number;
    size: number;
    totalCount: number;
}
// ===== packages/workit-types/lib/src/core/camunda/camundaService.d.ts
import { IMessage } from '../message';
import { FailureException } from './failureException';
export interface ICamundaService {
    hasBeenThreated: boolean;
    /** Complete the task with a success */
    ack(message: IMessage): Promise<void>;
    /**
     * Fail the task with an informative message as to the cause. Optionally pass in a value remaining retries.
     * Pass in 0 for retries to raise an incident
     */
    nack(e: FailureException): Promise<void>;
}
// ===== packages/workit-types/lib/src/core/camunda/createWorkflowInstance.d.ts
export interface ICreateWorkflowInstance<T = unknown> {
    bpmnProcessId: string;
    version?: number;
    variables: T;
}
// ===== packages/workit-types/lib/src/core/camunda/createWorkflowInstanceResponse.d.ts
export interface ICreateWorkflowInstanceResponse {
    workflowKey: string;
    bpmnProcessId: string;
    version: number;
    workflowInstanceKey: string;
}
// ===== packages/workit-types/lib/src/core/camunda/deployWorkflowResponse.d.ts
import { IWorkflowResponse } from './workflowResponse';
export interface IDeployWorkflowResponse extends IWorkflowResponse {
    key: string;
}
// ===== packages/workit-types/lib/src/core/camunda/failureException.d.ts
export declare class FailureException extends Error {
    retries: number;
    retryTimeout: number;
    constructor(message?: string, retries?: number, retryTimeout?: number);
}
// ===== packages/workit-types/lib/src/core/camunda/incidentException.d.ts
export declare class IncidentException extends Error {
    get code(): string;
    get retries(): number;
}
// ===== packages/workit-types/lib/src/core/camunda/index.d.ts
export * from './camundaService';
export * from './createWorkflowInstance';
export * from './createWorkflowInstanceResponse';
export * from './deployWorkflowResponse';
export * from './failureException';
export * from './incidentException';
export * from './workflowProps';
export * from './workflowPropsBase';
export * from './publishMessage';
export * from './updateWorkflowRetry';
export * from './updateWorkflowVariables';
export * from './workflow';
export * from './workflowClient';
export * from './workflowDefinition';
export * from './workflowOptions';
export * from './workflowResponse';
// ===== packages/workit-types/lib/src/core/camunda/publishMessage.d.ts
export interface IPublishMessage<T, K> {
    /** Should match the "Message Name" in a BPMN Message  */
    name: string;
    correlation: K;
    /**
     * Unique ID for this message.
     * It's the processInstanceId in the bpmn plateform. Optional if it's a message start event.
     */
    messageId?: string;
    variables: T;
}
// ===== packages/workit-types/lib/src/core/camunda/updateWorkflowRetry.d.ts
export interface IUpdateWorkflowRetry {
    jobKey: string;
    retries: number;
}
// ===== packages/workit-types/lib/src/core/camunda/updateWorkflowVariables.d.ts
export interface IUpdateWorkflowVariables<T = unknown> {
    processInstanceId: string;
    variables: T;
    local?: boolean;
}
// ===== packages/workit-types/lib/src/core/camunda/workflow.d.ts
export interface IWorkflow {
    bpmnProcessId: string;
    workflowKey: string;
    resourceName: string;
    version: number;
}
// ===== packages/workit-types/lib/src/core/camunda/workflowClient.d.ts
import { IPagination } from '../../commons/pagination';
import { IPaginationOptions } from '../../commons/paginationOptions';
import { ICreateWorkflowInstance } from './createWorkflowInstance';
import { ICreateWorkflowInstanceResponse } from './createWorkflowInstanceResponse';
import { IDeployWorkflowResponse } from './deployWorkflowResponse';
import { IPublishMessage } from './publishMessage';
import { IUpdateWorkflowRetry } from './updateWorkflowRetry';
import { IUpdateWorkflowVariables } from './updateWorkflowVariables';
import { IWorkflow } from './workflow';
import { IWorkflowDefinition, IWorkflowDefinitionRequest } from './workflowDefinition';
import { IWorkflowOptions } from './workflowOptions';
export interface IWorkflowClient {
    deployWorkflow<T = any>(absPath: string, override?: T): Promise<Readonly<IDeployWorkflowResponse>>;
    getWorkflows(options?: Partial<IWorkflowOptions & IPaginationOptions>): Promise<IPagination<IWorkflow>>;
    updateVariables(payload: IUpdateWorkflowVariables): Promise<void>;
    updateJobRetries(payload: IUpdateWorkflowRetry): Promise<void>;
    publishMessage<T = unknown>(payload: IPublishMessage<T, unknown>): Promise<void>;
    cancelWorkflowInstance(instance: number | string): Promise<void>;
    createWorkflowInstance<T = unknown>(payload: ICreateWorkflowInstance<T>): Promise<ICreateWorkflowInstanceResponse>;
    resolveIncident(incidentKey: string): Promise<void>;
    getWorkflow(payload: IWorkflowDefinitionRequest): Promise<IWorkflowDefinition>;
}
// ===== packages/workit-types/lib/src/core/camunda/workflowDefinition.d.ts
export interface IWorkflowDefinition extends IWorkflowProcessIdDefinition, IWorkflowDefinitionKey {
    version: number;
    resourceName: string;
    bpmnXml: string;
}
export type IWorkflowDefinitionRequest = IWorkflowProcessIdDefinition | IWorkflowDefinitionKey;
export interface IWorkflowProcessIdDefinition {
    /**
     * Warning: Camunda BPM platform is not compatible with "version" property due to API restriction,
     * please use workflowKey. Because workflowKey includes "version" in Camunda BPM plateform
     */
    version?: number;
    /**
     * See your BPMN process id on your BPMN file
     *
     * Example:
     * - CamundaBPM: "DEMO" not compatible with version property due to API restriction, please use workflowKey
     */
    bpmnProcessId: string;
}
export interface IWorkflowDefinitionKey {
    /**
     * Example:
     * - CamundaBPM: "DEMO:2:weqw-qweweqw-fhdjfh-sjjss"
     */
    workflowKey: string;
}
// ===== packages/workit-types/lib/src/core/camunda/workflowOptions.d.ts
export interface IWorkflowOptions {
    bpmnProcessId: string;
}
// ===== packages/workit-types/lib/src/core/camunda/workflowProps.d.ts
import { ICustomHeaders } from '../../commons/customHeaders';
import { IWorkflowPropsBase } from './workflowPropsBase';
export interface IWorkflowProps<T = ICustomHeaders> extends Readonly<IWorkflowPropsBase> {
    customHeaders: T;
}
// ===== packages/workit-types/lib/src/core/camunda/workflowPropsBase.d.ts
export interface IWorkflowPropsBase {
    activityId: string;
    jobKey: string;
    processInstanceId: string;
    workflowKey: string;
    workflowInstanceKey: string;
    workflowDefinitionVersion: number;
    bpmnProcessId: string;
    retries: number | null;
    lockExpirationTime: Date;
    topicName: string;
    workerId: string;
    [custom: string]: any;
}
// ===== packages/workit-types/lib/src/core/camunda/workflowResponse.d.ts
import { IWorkflow } from './workflow';
export interface IWorkflowResponse {
    workflows: IWorkflow[];
}
// ===== packages/workit-types/lib/src/core/client.d.ts
import { IMessage } from './message';
export interface IClient<T = unknown> {
    subscribe(onMessageReceived: (message: IMessage, service: T) => Promise<void>): Promise<void>;
    unsubscribe(): Promise<void>;
}
// ===== packages/workit-types/lib/src/core/failureStrategy.d.ts
import { IMessage } from './message';
export interface IFailureStrategy<T = unknown> {
    handle(error: any, message: IMessage, service: T): Promise<void>;
}
// ===== packages/workit-types/lib/src/core/interceptor.d.ts
import { IMessage } from './message';
/**
 * When we receive a payload from the client, we execute all interceptors.
 * Those interceptors return IMessage that is merged (Shallow copy for body and customHeaders).
 * This payload is passed to the task bound to the IoC.
 */
export type Interceptor = <T = IMessage>(message: T) => Promise<T>;
// ===== packages/workit-types/lib/src/core/ioc.d.ts
export interface IIoC {
    bindToObject<T = any>(obj: T, serviceIdentifier: symbol | string, named?: string): void;
    unbind(name: string | symbol): boolean;
    bindTo<T = any>(ctor: new (...args: any[]) => T, serviceIdentifier: string | symbol, dependencies?: (symbol | string)[], named?: string | symbol | null, singletonMode?: boolean): void;
    bind<T = any>(serviceIdentifier: string, ctor: new (...args: any[]) => T, targetNamed: string, singletonMode?: boolean): void;
    get<T>(serviceIdentifier: symbol | string, named?: string | symbol): T;
    /**
     * Useful for getting task instance for a specific workflow.
     * It can check if there is a task for a specific workflow version or it will rollback to the serviceIdentifier if nothing is boundNamed.
     * Otherwise it will throw an error
     */
    getTask<T = any>(serviceIdentifier: symbol | string, workflow?: {
        bpmnProcessId: string;
        version: number;
    }): T;
    bindTask(ctor: any, serviceIdentifier: string | symbol, workflow: {
        bpmnProcessId: string;
        version?: number;
    }, dependencies?: (symbol | string)[], singletonMode?: boolean): void;
}
// ===== packages/workit-types/lib/src/core/message.d.ts
export interface IMessageBase<TBody = unknown, TProps = unknown> {
    body: TBody;
    properties: TProps;
}
export type IMessage<TBody = any, TProps = any> = IMessageBase<TBody, TProps>;
// ===== packages/workit-types/lib/src/core/successStrategy.d.ts
import { IMessage } from './message';
export interface ISuccessStrategy<T = unknown> {
    handle(message: IMessage, service: T): Promise<void>;
}
// ===== packages/workit-types/lib/src/http/headers.d.ts
export interface IHeaders {
    [custom: string]: string;
}
// ===== packages/workit-types/lib/src/http/httpOptions.d.ts
import { IHeaders } from './headers';
export interface IHttpOptions {
    headers: IHeaders;
    params: Record<string, unknown>;
}
// ===== packages/workit-types/lib/src/http/httpResponse.d.ts
import { IHeaders } from './headers';
/**
 * https://www.npmjs.com/package/axios#response-schema
 */
export interface IHttpResponse<T = any> {
    data: T;
    status: number;
    statusText: string;
    headers: IHeaders;
    [custom: string]: any;
}
// ===== packages/workit-types/lib/src/index.d.ts
export * from './commons/customHeaders';
export * from './commons/pagination';
export * from './commons/paginationOptions';
export * from './commons/paging';
export * from './commons/logLevel';
export * from './commons/logger';
export * from './process/process';
export * from './process/processHandler';
export * from './process/processHandlerConfig';
export * from './utils/validation';
export * from './core/interceptor';
export * from './core/message';
export * from './core/client';
export * from './core/successStrategy';
export * from './core/failureStrategy';
export * from './core/camunda';
export * from './core/ioc';
export * from './tasks/task';
export * from './plugin';
export * from './tracer/tracerPropagator';
export * from './http/headers';
export * from './http/httpOptions';
export * from './http/httpResponse';
export * from './camundaBpm';
export * from './aws';
// ===== packages/workit-types/lib/src/plugin/hookState.d.ts
export declare enum HookState {
    UNINITIALIZED = 0,
    LOADED = 1,
    UNLOADED = 2
}
// ===== packages/workit-types/lib/src/plugin/index.d.ts
export * from './hookState';
export * from './plugin';
export * from './pluginConfig';
export * from './plugins';
// ===== packages/workit-types/lib/src/plugin/plugin.d.ts
import { IIoC } from '../core/ioc';
import { ILogger } from '../commons/logger';
import { IPluginConfig } from './pluginConfig';
export interface IPlugin {
    /**
     * Contains all supported versions.
     * All versions must be compatible with [semver](https://semver.org/spec/v2.0.0.html) format.
     * If the version is not supported, we won't apply tasks (see `enable` method).
     * If omitted, all versions of the module will be used.
     * NOT IMPLEMENTED YET
     */
    supportedVersions?: string[];
    /**
     * Name of the module.
     */
    moduleName: string;
    /**
     * Method that enables the tasks.
     * @param ioc ioc that let you bind tasks among other objects
     * @param logger a logger instance.
     * @param [config] an object to configure the plugin.
     */
    enable(ioc: IIoC, logger: ILogger, config?: IPluginConfig): void;
    /** Method to disable the tasks  */
    disable(): void;
}
// ===== packages/workit-types/lib/src/plugin/pluginConfig.d.ts
export interface IPluginConfig {
    /**
     * Whether to enable the plugin.
     * @default true
     */
    enabled?: boolean;
    /**
     * Path of the trace plugin to load.
     */
    path?: string;
}
// ===== packages/workit-types/lib/src/plugin/plugins.d.ts
import { IPluginConfig } from './pluginConfig';
export interface IPlugins {
    [pluginName: string]: IPluginConfig;
}
// ===== packages/workit-types/lib/src/process/process.d.ts
import { IProcessHandler } from './processHandler';
export interface IProcess {
    on(event: 'starting' | 'running' | 'stopping' | 'stopped', listener: () => void): this;
    start(): void;
    run(): Promise<void>;
    stop(): Promise<void>;
    getProcessHandler(): IProcessHandler;
}
// ===== packages/workit-types/lib/src/process/processHandler.d.ts
import { IMessage } from '../core/message';
export interface IProcessHandler {
    on(event: 'message-handled', listener: (e: Error, message: IMessage) => void): this;
    on(event: 'message', listener: (message: IMessage) => void): this;
    handle(...args: any[]): Promise<void>;
}
// ===== packages/workit-types/lib/src/process/processHandlerConfig.d.ts
import { Interceptor } from '../core/interceptor';
import { ITracerPropagator } from '../tracer/tracerPropagator';
export interface IProcessHandlerConfig {
    /**
     * When we receive a payload from the client, we execute all interceptors.
     * Those interceptors return IMessage that is merged (Shallow copy for body and customHeaders).
     * This payload is passed to the task (bound to the IoC).
     */
    interceptors?: Interceptor | Interceptor[];
    /**
     * Used for extracting traceId from message
     */
    propagation?: ITracerPropagator;
}
// ===== packages/workit-types/lib/src/tasks/task.d.ts
import { IMessage } from '../core/message';
export interface ITask<I> {
    readonly name: string;
    /**
     * All your business logic related to the task should be executed here.
     * A task tends to be a controller, so you can inject services among other things in the ctor
     */
    execute(model: I): Promise<IMessage>;
}
// ===== packages/workit-types/lib/src/tracer/tracerPropagator.d.ts
import { Context } from '@opentelemetry/api';
import { IMessageBase } from '../core/message';
/**
 * Utility for tracer
 */
export interface ITracerPropagator {
    /**
     * Used for extracting traceId from message
     *
     * @param {IMessageBase} message the message coming from the server
     */
    extractFromMessage(message: IMessageBase): Context | undefined;
}
// ===== packages/workit-types/lib/src/utils/validation.d.ts
export type ValidationFn = (value: string) => boolean;
// ===== packages/workit/lib/src/camunda-n-mq/client.d.ts
import { IClient, IMessage } from '@villedemontreal/workit-types';
import 'reflect-metadata';
export declare class Client<TClient extends IClient> {
    protected _onMessageReceived: (message: IMessage, service: unknown) => Promise<void>;
    protected readonly _client: TClient;
    constructor(client: TClient);
    subscribe(handler: (message: IMessage, service: unknown) => Promise<void>): Promise<void>;
    unsubscribe(): Promise<void>;
    private _execute;
    private _startSubscriber;
}
// ===== packages/workit/lib/src/camunda-n-mq/clientManager.d.ts
import { ICreateWorkflowInstance, ICreateWorkflowInstanceResponse, IDeployWorkflowResponse, IPagination, IPaginationOptions, IPublishMessage, IUpdateWorkflowRetry, IUpdateWorkflowVariables, IWorkflow, IWorkflowClient, IWorkflowDefinition, IWorkflowDefinitionRequest, IWorkflowOptions } from '@villedemontreal/workit-types';
import 'reflect-metadata';
export declare abstract class ClientManager<TClient extends IWorkflowClient> implements IWorkflowClient {
    protected readonly _client: TClient;
    constructor(client: TClient);
    deployWorkflow(bpmnPath: string, override?: any): Promise<IDeployWorkflowResponse>;
    getWorkflows(options?: Partial<IWorkflowOptions & IPaginationOptions>): Promise<IPagination<IWorkflow>>;
    getWorkflow(payload: IWorkflowDefinitionRequest): Promise<IWorkflowDefinition>;
    /**
     * Notice that you cannot pass "File" in variables for now.
     */
    updateVariables(payload: IUpdateWorkflowVariables): Promise<void>;
    updateJobRetries(payload: IUpdateWorkflowRetry): Promise<void>;
    publishMessage<T, K>(payload: IPublishMessage<T, K>): Promise<void>;
    createWorkflowInstance<T>(model: ICreateWorkflowInstance<T>): Promise<ICreateWorkflowInstanceResponse>;
    resolveIncident(incidentKey: string): Promise<void>;
    cancelWorkflowInstance(instanceId: string): Promise<void>;
}
// ===== packages/workit/lib/src/camundaBpm/camundaBpmWorker.d.ts
import { Worker } from '@villedemontreal/workit-core';
import { ICamundaService, IClient, IProcessHandler } from '@villedemontreal/workit-types';
import { Client } from '../camunda-n-mq/client';
export declare class CamundaBpmWorker extends Worker {
    constructor(client: Client<IClient<ICamundaService>>, processHandler: IProcessHandler);
}
// ===== packages/workit/lib/src/camundaBpm/camundaManager.d.ts
import { IWorkflowClient } from '@villedemontreal/workit-types';
import { ClientManager } from '../camunda-n-mq/clientManager';
export declare class CamundaManager extends ClientManager<IWorkflowClient> {
    constructor(client: IWorkflowClient);
}
// ===== packages/workit/lib/src/config/constants/identifiers.d.ts
export declare const SERVICE_IDENTIFIER: {
    /**
     * Bind the Generic Camunda client you want to use
     */
    camunda_client: symbol;
    /**
     * Bind your own generic client [[Client<IClient>]]
     */
    client: symbol;
    /**
     * Bind your own client manager [[ClientManager<IClient>]]
     */
    client_manager: symbol;
    /**
     * Bind your own config for Camunda system
     */
    camunda_config: symbol;
    camunda_oauth_info: symbol;
    camunda_repository: symbol;
    camunda_service: symbol;
    camunda_external_client: symbol;
    camunda_external_config: symbol;
    logger: symbol;
    failure_strategy: symbol;
    success_strategy: symbol;
    process_handler: symbol;
    process_handler_config: symbol;
    worker: symbol;
    tracer: symbol;
    tracer_propagator: symbol;
    stepfunction_repository: symbol;
    sqs_config: symbol;
    stepfunction_config: symbol;
};
// ===== packages/workit/lib/src/config/constants/index.d.ts
export declare class Constants {
    private static _instance;
    private _envs;
    private constructor();
    /**
     * Singleton
     * @readonly
     * @static
     * @type {Constants}
     * @memberof Constants
     */
    static get instance(): Readonly<Constants>;
    /**
     * Known environment types
     * @readonly
     * @memberof Constants
     */
    get envs(): {
        dev: string;
        accept: string;
        prod: string;
    };
}
export declare const constants: Readonly<Constants>;
// ===== packages/workit/lib/src/config/constants/tag.d.ts
export declare const TAG: {
    stepFunction: symbol;
    camundaBpm: symbol;
};
// ===== packages/workit/lib/src/config/container.d.ts
export {};
// ===== packages/workit/lib/src/config/ioc.d.ts
import './container';
export declare const dirname: string;
// ===== packages/workit/lib/src/index.d.ts
import './config/ioc';
export * from './config/constants';
export * from './config/constants/identifiers';
export * from './config/constants/tag';
export * from './config/ioc';
export * from './camunda-n-mq/client';
export * from './camunda-n-mq/clientManager';
export * from './stepFunction/stepFunctionManager';
// ===== packages/workit/lib/src/stepFunction/stepFunctionManager.d.ts
import { IWorkflowClient } from '@villedemontreal/workit-types';
import { ClientManager } from '../camunda-n-mq/clientManager';
export declare class StepFunctionManager extends ClientManager<IWorkflowClient> {
    constructor(client: IWorkflowClient);
}
// ===== packages/workit/lib/src/stepFunction/stepFunctionWorker.d.ts
import { Worker } from '@villedemontreal/workit-core';
import { ICamundaService, IClient, IProcessHandler } from '@villedemontreal/workit-types';
import { Client } from '../camunda-n-mq/client';
export declare class StepFunctionWorker extends Worker {
    constructor(client: Client<IClient<ICamundaService>>, processHandler: IProcessHandler);
}
