import { createApplication } from '@/islandis/application/testing'
import { CarRecyclingClientService } from '@/islandis/clients/car-recycling'
import { Test, TestingModule } from '@nestjs/testing'
import { CarRecyclingService } from './car-recycling.service'
import { createCurrentUser } from '@/islandis/testing/fixtures'
import { LOGGER_PROVIDER, logger } from '@/islandis/logging'
import { VehicleSearchApi } from '@/islandis/clients/vehicles'

describe('CarRecyclingService', () => {
  let carRecyclingService: CarRecyclingService

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CarRecyclingService,
        {
          provide: LOGGER_PROVIDER,
          useValue: logger,
        },
        {
          provide: CarRecyclingClientService,
          useClass: jest.fn(() => ({
            sendApplication: () =>
              Promise.resolve({
                applicationLineId: '123A',
              }),
          })),
        },
        VehicleSearchApi,
      ],
    }).compile()

    carRecyclingService = module.get<CarRecyclingService>(CarRecyclingService)
  })

  it('should send car recycling application', async () => {
    const auth = createCurrentUser()
    const application = createApplication({
      answers: {
        'vehicles.selectedVehicles': [
          {
            permno: 'AH-H32',
          },
        ],
        'vehicles.canceledVehicles': [],
      },
    })

    // Also need to mock the Create vehicles here
    jest.spyOn(carRecyclingService, 'createOwner').mockImplementation(jest.fn())

    // Also need to mock the Create vehicles here
    jest
      .spyOn(carRecyclingService, 'createVehicle')
      .mockImplementation(jest.fn())

    // Also need to mock the recycling vehicles
    jest
      .spyOn(carRecyclingService, 'recycleVehicle')
      .mockImplementation(jest.fn())

    const result = await carRecyclingService.sendApplication({
      application,
      auth,
      currentUserLocale: 'is',
    })

    expect(result).toBeTruthy()
  })
})
