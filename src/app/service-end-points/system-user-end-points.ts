export type ReadonlySystemEndpoints = {
    readonly AuthenticateUser: string;
}

const controllerSystemUser = 'api/SystemUser/';

const SystemEndPoints: ReadonlySystemEndpoints = {
    AuthenticateUser: `${controllerSystemUser}AuthenticateUser`,
}

export { SystemEndPoints }