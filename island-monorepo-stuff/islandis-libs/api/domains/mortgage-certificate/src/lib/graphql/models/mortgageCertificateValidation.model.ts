import { Field, ObjectType } from '@nestjs/graphql'
import { MortgageCertificateValidation } from '@/islandis/clients/syslumenn'

@ObjectType()
export class MortgageCertificateValidationModel
  implements MortgageCertificateValidation
{
  @Field()
  propertyNumber!: string

  @Field()
  exists!: boolean

  @Field()
  hasKMarking!: boolean
}
