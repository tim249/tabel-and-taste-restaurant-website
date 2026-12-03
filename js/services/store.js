// Keep browser storage in one place so the rest of the site stays simple.
const DATABASE_NAME = 'restaurant-site';
const DATABASE_VERSION = 1;
const DATA_KEY = 'data';

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);

    request.onupgradeneeded = () => {
      request.result.createObjectStore('kv');
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function useStore(mode, action) {
  const database = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction('kv', mode);
    const request = action(transaction.objectStore('kv'));

    transaction.oncomplete = () => resolve(request.result);
    transaction.onerror = () => reject(transaction.error);
  });
}

function resizeImage(file) {
  return new Promise((resolve) => {
    const image = new Image();
    const objectUrl = URL.createObjectURL(file);

    image.onload = () => {
      const scale = Math.min(1, 1400 / Math.max(image.width, image.height));
      const canvas = document.createElement('canvas');
      canvas.width = image.width * scale;
      canvas.height = image.height * scale;
      canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(objectUrl);
      resolve(canvas.toDataURL('image/jpeg', 0.82));
    };

    image.src = objectUrl;
  });
}

function migratePlateCustomizer(saved) {
  for (const name of ['Breakfast', 'Lunch']) {
    const seedCategory = SEED.cats.find((category) => category.name === name);
    const savedCategory = saved.cats.find((category) => category.name === name);
    if (!seedCategory || !savedCategory) continue;

    const oldFeature = savedCategory.items.find((item) =>
      item.name?.trim().toLowerCase() === 'customize plate');
    savedCategory.plateCustomizer ||= structuredClone(seedCategory.plateCustomizer);

    if (name === 'Breakfast' && !savedCategory.plateCustomizer.groups?.length) {
      savedCategory.plateCustomizer = structuredClone(seedCategory.plateCustomizer);
    }
    if (name === 'Breakfast' && oldFeature?.customOptions?.length) {
      savedCategory.plateCustomizer.groups = structuredClone(oldFeature.customOptions);
    }
    savedCategory.items = savedCategory.items.filter((item) =>
      item.name?.trim().toLowerCase() !== 'customize plate');
  }
}

const store = {
  async load() {
    const saved = await useStore('readonly', (objectStore) => objectStore.get(DATA_KEY));
    if (!saved) return structuredClone(SEED);

    const migrationKey = 'migration-customize-plate-v3';
    const migrationDone = await useStore(
      'readonly',
      (objectStore) => objectStore.get(migrationKey),
    );

    if (!migrationDone) {
      migratePlateCustomizer(saved);

      await useStore('readwrite', (objectStore) => {
        objectStore.put(saved, DATA_KEY);
        return objectStore.put(true, migrationKey);
      });
    }

    const welcomeVideoKey = 'migration-welcome-video-v2';
    const welcomeVideoDone = await useStore(
      'readonly',
      (objectStore) => objectStore.get(welcomeVideoKey),
    );
    if (!welcomeVideoDone) {
      if (
        saved.site?.video === 'assets/video/welcome.mp4' ||
        saved.site?.video === 'assets/video/table-and-taste-welcome.mp4'
      ) {
        saved.site.video = 'assets/video/table-and-taste-chef-hero.mp4';
      }
      await useStore('readwrite', (objectStore) => {
        objectStore.put(saved, DATA_KEY);
        return objectStore.put(true, welcomeVideoKey);
      });
    }

    const breakfastPhotosKey = 'migration-breakfast-photo-items-v1';
    const breakfastPhotosDone = await useStore(
      'readonly',
      (objectStore) => objectStore.get(breakfastPhotosKey),
    );
    if (!breakfastPhotosDone) {
      const breakfast = saved.cats.find((category) =>
        category.name.trim().toLowerCase() === 'breakfast');
      if (breakfast) {
        const seedBreakfast = SEED.cats.find((category) => category.name === 'Breakfast');
        breakfast.plateCustomizer ||= structuredClone(seedBreakfast.plateCustomizer);
        const groups = breakfast.plateCustomizer.groups || [];
        const eggGroup = groups.find((group) =>
          group.group.trim().toLowerCase() === 'eggs and meat');
        if (eggGroup && !eggGroup.items.some((item) => item.toLowerCase() === 'boiled egg')) {
          eggGroup.items.push('Boiled egg');
        }
        let eastAfrican = groups.find((group) =>
          group.group.trim().toLowerCase() === 'east african favourites');
        if (!eastAfrican) {
          eastAfrican = { group: 'East African favourites', items: [] };
          groups.push(eastAfrican);
        }
        for (const item of ['Chapati', 'Samosa']) {
          if (!eastAfrican.items.some((savedItem) => savedItem.toLowerCase() === item.toLowerCase())) {
            eastAfrican.items.push(item);
          }
        }
        breakfast.plateCustomizer.groups = groups;
      }
      await useStore('readwrite', (objectStore) => {
        objectStore.put(saved, DATA_KEY);
        return objectStore.put(true, breakfastPhotosKey);
      });
    }

    const toastPhotoKey = 'migration-toast-photo-item-v1';
    const toastPhotoDone = await useStore(
      'readonly',
      (objectStore) => objectStore.get(toastPhotoKey),
    );
    if (!toastPhotoDone) {
      const breakfast = saved.cats.find((category) =>
        category.name.trim().toLowerCase() === 'breakfast');
      const breadGroup = breakfast?.plateCustomizer?.groups.find((group) =>
        group.group.trim().toLowerCase() === 'bread and pastry');
      if (breadGroup) {
        const toastIndex = breadGroup.items.findIndex((item) => item.trim().toLowerCase() === 'toast');
        if (toastIndex >= 0) breadGroup.items[toastIndex] = 'Toast bread (2 slices)';
        else if (!breadGroup.items.some((item) => item.toLowerCase() === 'toast bread (2 slices)')) {
          breadGroup.items.push('Toast bread (2 slices)');
        }
      }
      await useStore('readwrite', (objectStore) => {
        objectStore.put(saved, DATA_KEY);
        return objectStore.put(true, toastPhotoKey);
      });
    }

    const berriesPhotoKey = 'migration-breakfast-berries-photo-v1';
    const berriesPhotoDone = await useStore(
      'readonly',
      (objectStore) => objectStore.get(berriesPhotoKey),
    );
    if (!berriesPhotoDone) {
      const breakfast = saved.cats.find((category) =>
        category.name.trim().toLowerCase() === 'breakfast');
      const sides = breakfast?.plateCustomizer?.groups.find((group) =>
        group.group.trim().toLowerCase() === 'sides and spreads');
      if (sides && !sides.items.some((item) => item.toLowerCase() === 'fresh mixed berries')) {
        sides.items.unshift('Fresh mixed berries');
      }
      await useStore('readwrite', (objectStore) => {
        objectStore.put(saved, DATA_KEY);
        return objectStore.put(true, berriesPhotoKey);
      });
    }

    return saved;
  },

  async save(data) {
    await useStore('readwrite', (objectStore) => objectStore.put(data, DATA_KEY));
  },

  async upload(file, isImage) {
    if (isImage) return resizeImage(file);

    const key = 'video-' + Date.now();
    await useStore('readwrite', (objectStore) => objectStore.put(file, key));
    return 'idb:' + key;
  },

  async url(reference) {
    if (!reference || !reference.startsWith('idb:')) return reference || '';

    const blob = await useStore(
      'readonly',
      (objectStore) => objectStore.get(reference.slice(4)),
    );
    return blob ? URL.createObjectURL(blob) : '';
  },
};
