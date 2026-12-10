import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import {
  defaultDbMem,
  fulcrumConf,
  syncedDbMem,
} from '../fileModels/fulcrum.conf'
import { storeJson } from '../fileModels/store.json'

export const v_2_1_4_6 = VersionInfo.of({
  version: '2.1.4:6',
  releaseNotes: {
    en_US:
      'Database Memory set to 2048 MB now drops to 512 MB once the address index is built, freeing memory for your other services. If you chose 2048 yourself, set it again in Configure.',
    es_ES:
      'La Memoria de base de datos fijada en 2048 MB ahora baja a 512 MB cuando el índice de direcciones está construido, lo que libera memoria para tus otros servicios. Si 2048 fue tu elección, vuelve a establecerlo en Configurar.',
    de_DE:
      'Ein auf 2048 MB gesetzter Datenbankspeicher sinkt jetzt auf 512 MB, sobald der Adressindex aufgebaut ist, und gibt Speicher für deine anderen Dienste frei. Wenn du 2048 selbst gewählt hast, setze den Wert unter Konfigurieren erneut.',
    pl_PL:
      'Pamięć bazy danych ustawiona na 2048 MB spada teraz do 512 MB po zbudowaniu indeksu adresów, zwalniając pamięć dla twoich pozostałych usług. Jeśli 2048 to twój wybór, ustaw tę wartość ponownie w Konfiguruj.',
    fr_FR:
      "La Mémoire de la base de données réglée sur 2048 Mo descend désormais à 512 Mo une fois l'index d'adresses construit, ce qui libère de la mémoire pour vos autres services. Si vous aviez choisi 2048 vous-même, définissez-la à nouveau dans Configurer.",
  },
  migrations: {
    up: async ({ effects }) => {
      // The default written by the StartOS 0.3.5 package and by this one before 2.1.0:8.
      if ((await fulcrumConf.read((c) => c.db_mem).once()) === 2048) {
        await fulcrumConf.merge(effects, {
          db_mem: (await storeJson.read((s) => s.syncNotified).once())
            ? syncedDbMem()
            : defaultDbMem(),
        })
      }
    },
    down: IMPOSSIBLE,
  },
})
