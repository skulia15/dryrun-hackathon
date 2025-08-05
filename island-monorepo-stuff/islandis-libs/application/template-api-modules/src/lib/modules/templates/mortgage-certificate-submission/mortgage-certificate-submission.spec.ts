import { Test } from '@nestjs/testing'
import { logger, LOGGER_PROVIDER } from '@/islandis/logging'
import { createCurrentUser } from '@/islandis/testing/fixtures'
import {
  ApplicationStatus,
  ApplicationTypes,
} from '@/islandis/application/types'
import { SharedTemplateApiService } from '../../shared'
import { MortgageCertificateSubmissionService } from './mortgage-certificate-submission.service'
import {
  AdapterService,
  EmailService,
  emailModuleConfig,
} from '@/islandis/email-service'
import {
  SyslumennService,
  SyslumennClientModule,
} from '@/islandis/clients/syslumenn'
import { MortgageCertificateService } from '@/islandis/api/domains/mortgage-certificate'
import { ConfigService } from '@nestjs/config'
import {
  defineConfig,
  ConfigModule,
  IdsClientConfig,
} from '@/islandis/nest/config'
import { createApplication } from '@/islandis/application/testing'

const config = defineConfig({
  name: 'SyslumennApi',
  load: () => ({
    url: 'http://localhost',
    fetch: {
      timeout: '5000',
    },
    username: '',
    password: '',
  }),
})

describe('MortgageCertificateSubmissionService', () => {
  let mortgageCertificateSubmissionService: MortgageCertificateSubmissionService

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      imports: [
        SyslumennClientModule,
        ConfigModule.forRoot({
          isGlobal: true,
          load: [config, emailModuleConfig, IdsClientConfig],
        }),
      ],
      providers: [
        MortgageCertificateSubmissionService,
        SyslumennService,
        EmailService,
        AdapterService,
        {
          provide: MortgageCertificateService,
          useClass: jest.fn(() => ({
            async newMortgageCertificate() {
              return { success: true }
            },
          })),
        },
        {
          provide: LOGGER_PROVIDER,
          useValue: logger,
        },
        {
          provide: ConfigService,
          useClass: jest.fn(() => ({
            get: () => 'http://localhost',
          })),
        },
        {
          provide: SharedTemplateApiService,
          useClass: jest.fn(() => ({
            async getPaymentStatus() {
              return { fulfilled: true }
            },
            async sendEmail() {
              return 'messageId'
            },
          })),
        },
      ],
    }).compile()

    mortgageCertificateSubmissionService = module.get(
      MortgageCertificateSubmissionService,
    )
  })

  describe('submitApplication', () => {
    it('should send an email', async () => {
      const user = createCurrentUser()

      const application = createApplication({
        externalData: {
          createCharge: {
            data: {
              paymentUrl: 'someurl',
            },
            date: new Date(),
            status: 'success',
          },
        },
        typeId: ApplicationTypes.MORTGAGE_CERTIFICATE,
        status: ApplicationStatus.IN_PROGRESS,
      })

      const res = await mortgageCertificateSubmissionService.submitApplication({
        application,
        auth: user,
        currentUserLocale: 'is',
      })

      expect(res).toEqual({
        success: true,
      })
    })
  })
})
