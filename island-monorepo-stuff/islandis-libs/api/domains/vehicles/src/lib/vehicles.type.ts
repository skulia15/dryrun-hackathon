import { VehicleSearchDto } from '@/islandis/clients/vehicles'
import { OperatorAnonymityStatus } from './models/getVehicleSearch.model'

export interface VehicleSearchOperatorDto {
  operatorNames?: Array<string> | null
  operatorAnonymityStatus?: OperatorAnonymityStatus
}

export interface VehicleSearchCustomDto
  extends VehicleSearchDto,
    VehicleSearchOperatorDto {}
