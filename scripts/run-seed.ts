import 'dotenv/config'
import { createLocalReq, getPayload } from 'payload'
import config from '../src/payload.config'
import { seed } from '../src/endpoints/seed'

async function main() {
  const payload = await getPayload({ config })
  const req = await createLocalReq({ context: { disableRevalidate: true } }, payload)
  await seed({ payload, req })
  console.log('SEED_COMPLETE')
  process.exit(0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
