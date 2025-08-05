import { Table, Column, Model, DataType, PrimaryKey, Default } from 'sequelize-typescript'

@Table({
  tableName: 'user',
  timestamps: true,
  underscored: true, // backend-standards naming pattern
})
export class User extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id!: string

  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  email!: string

  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  username!: string

  @Column({
    field: 'national_id',
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  nationalId!: string
}
