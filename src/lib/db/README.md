# To Run a local development DB using a docker container

## one-time setup (root of project)

docker compose up -d # starts the DB

## each shell session

direnv allow # or `export $(cat .envrc | xargs)`

## create DB once (if you haven’t committed it already)

npx sequelize-cli db:create

## run migrations / seeds

npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all

### To create migrations

npx sequelize-cli migration:generate --name migration-name
Then fill the file with script

### To create Seed

npx sequelize-cli seed:generate --name demo-data
Then fill the file with relevant data

### To Run migrations

npx sequelize-cli db:migrate

### To run all seeds

npx sequelize-cli db:seed:all

docker run --name hackathon-pg \
 -e POSTGRES_USER=postgres \
 -e POSTGRES_PASSWORD=postgres \
 -p 5432:5432 -d postgres:16

Central server – spin up one Postgres instance accessible from your
LAN / VPN; give each developer a role or share one common role.

• Per-developer container – everyone runs the Docker
line above; they still share the same schema/migrations through Git,
but each has an isolated local database.

skuli@BATT-SKULI:/mnt/c/Users/skuli/Desktop/dryrun-hackathon$ export $(cat .env.development | xargs)
skuli@BATT-SKULI:/mnt/c/Users/skuli/Desktop/dryrun-hackathon$ echo $DB_PASSWORD
postgres
skuli@BATT-SKULI:/mnt/c/Users/skuli/Desktop/dryrun-hackathon$ npx sequelize-cli db:create

TODO: Add testing - jest
TODO: Setup test db on vercel
TODO: Remove mock user and use db instead

til að ná gagnagrunnnstengingu á WSL2
skuli@BATT-SKULI:/mnt/c/Users/skuli/Desktop/dryrun-hackathon$ export $(cat .env.development | xargs)
skuli@BATT-SKULI:/mnt/c/Users/skuli/Desktop/dryrun-hackathon$ npm run dev
