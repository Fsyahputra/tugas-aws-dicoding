
import jwt from "jsonwebtoken";
import { createContainer } from "instances-container";
import UserRepository from "./repository/UserRepositoryPostgres";
import IdGenerator from "./IdGenerator/nanoId/IdGenerator";
import { nanoid } from "nanoid";
import pool from "./database/postGres/pg";
import AuthRepository from "./repository/AuthRepositoryPostgres";
import PasswordHasher from "./security/bcryptPasswordHasher";
import bcrypt from "bcrypt";
import TokenManager from "./security/jwtTokenManager";
import LoginUseCase from "../Applications/use_case/Login";
import RefreshAuthUseCase from "../Applications/use_case/RefreshAuth";
import RegisterUseCase from "../Applications/use_case/Register";
const cont = createContainer()

// registering infra
cont.register([
  {
    key: IdGenerator.name,
    Class: IdGenerator,
    parameter: {
      injectType: "parameter",
      dependencies: [
        {
          concrete: nanoid
        }
      ]
    }
  },
  {
    key: UserRepository.name,
    Class: UserRepository,
    parameter: {
      injectType: "parameter",
      dependencies: [
        {
          concrete: pool
        },
        {
          internal: IdGenerator.name
        }
      ]
    }
  },
  {
    key: AuthRepository.name,
    Class: AuthRepository,
    parameter: {
      injectType: "parameter",
      dependencies: [
        {
          concrete: pool
        },
        {
          internal: IdGenerator.name
        }
      ]
    }
  },
  {
    key: PasswordHasher.name,
    Class: PasswordHasher,
    parameter: {
      injectType: "parameter",
      dependencies: [{
        concrete: bcrypt
      }]
    }
  },
  {
    key: TokenManager.name,
    Class: TokenManager,
    parameter: {
      injectType: "parameter",
      dependencies: [
        {
          concrete: jwt
        }
      ]
    }
  },
])
// registering useCase 
cont.register([
  {
    key: RefreshAuthUseCase.name,
    Class: RefreshAuthUseCase,
    parameter: {
      injectType: "parameter",
      dependencies: [
        {
          internal: AuthRepository.name,
        },
        {
          internal: TokenManager.name
        }
      ]
    }
  },
  {
    key: LoginUseCase.name,
    Class: LoginUseCase,
    parameter: {
      injectType: "parameter",
      dependencies: [
        {
          internal: UserRepository.name
        },
        {
          internal: PasswordHasher.name
        },
        {
          internal: TokenManager.name
        },
        {
          internal: AuthRepository.name
        }
      ]
    }
  },
  {
    key: RegisterUseCase.name,
    Class: RegisterUseCase,
    parameter: {
      injectType: "parameter",
      dependencies: [
        {
          internal: PasswordHasher.name
        },
        {
          internal: UserRepository.name
        }
      ]
    }
  }
])

export default cont
