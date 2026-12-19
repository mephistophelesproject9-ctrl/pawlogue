document.addEventListener('DOMContentLoaded', () => {
  const search = document.getElementById('petSearch');
  const species = document.getElementById('speciesFilter');
  const size = document.getElementById('sizeFilter');
  const grid = document.getElementById('petGrid');
  const count = document.getElementById('resultCount');
  const empty = document.getElementById('emptyState');
  const clear = document.getElementById('clearFilters');
  if (!grid) return;
  let timer;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const card = pet => `<article class="pet-card"><a class="pet-image-link" href="/pets/${pet.id}"><img class="pet-image" src="${esc(pet.image)}" alt="${esc(pet.name)}" loading="eager" decoding="async"><span class="pet-tag">${esc(pet.species)}</span></a><div class="pet-card-body"><div class="pet-card-top"><h3><a href="/pets/${pet.id}">${esc(pet.name)}</a></h3><span class="pet-gender">${pet.gender === 'Female' ? '♀' : '♂'}</span></div><p class="pet-breed">${esc(pet.breed)}</p><div class="pet-meta"><span>◷ ${esc(pet.age)}</span><span>⌖ ${esc(pet.location)}</span></div><a class="text-link" href="/pets/${pet.id}">Meet ${esc(pet.name)} <span>↗</span></a></div></article>`;
  async function load() {
    const params = new URLSearchParams({ search: search.value, species: species.value, size: size.value });
    grid.classList.add('is-refreshing');
    try {
      const response = await fetch(`/api/pets?${params.toString()}`, { headers: { Accept: 'application/json' } });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error('Could not load pets.');
      grid.innerHTML = result.pets.map(card).join('');
      count.textContent = result.pets.length;
      empty.classList.toggle('hidden', result.pets.length > 0);
    } catch (error) {
      empty.classList.remove('hidden');
      empty.querySelector('p').textContent = 'We could not refresh the list. Please try again.';
    } finally { grid.classList.remove('is-refreshing'); }
  }
  search.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(load, 220); });
  species.addEventListener('change', load); size.addEventListener('change', load);
  if (clear) clear.addEventListener('click', () => { search.value = ''; species.value = 'All'; size.value = 'All'; load(); });
});
