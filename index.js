const pokemons = [
  {
    id: "P001",
    name: "Pikachu",
    type: "Electric",
    level: 50,
    hp: 45,
  },
  {
    id: "P002",
    name: "Charmander",
    type: "Fire",
    level: 80,
    hp: 60,
  },
  {
    id: "P003",
    name: "Eve",
    type: "Normal",
    level: 30,
    hp: 25,
  },
  {
    id: "P004",
    name: "Mew",
    type: "Psychic",
    level: 90,
    hp: 55,
  },
  {
    id: "P005",
    name: "New To",
    type: "Psychic",
    level: 100,
    hp: 90,
  },
];

const addPokemon = () => {
  const id = prompt("Vui lòng nhập ID cần thêm:");
  if (pokemons.find((s) => s.id === id))
    return alert("ID đã tồn tại, vui lòng chọn ID khác.");
  const newName = prompt("Vui lòng nhập tên Pokemon cần thêm:");
  if (pokemons.find((s) => s.name.toUpperCase() === newName.toUpperCase()))
    return alert("Tên Pokémon đã có trong đội.");
  const newLevel = +prompt("Vui lòng nhập level Pokemon cần thêm:");
  if (newLevel > 100 || newLevel < 1)
    return alert("Cấp độ phải là số nguyên từ 1 đến 100.");
  const newHp = +prompt("Vui lòng nhập HP của Pokemon cần thêm:");
  if (newHp <= 0) return alert("HP phải là số và lớn hơn 0.");
  const newType = prompt("Vui lòng nhập hệ của Pokemon");
  if (newType in ["Electric", "Fire", "Water", "Grass", "Psychic", "Normal"])
    return alert(
      "Hệ không hợp lệ. Phải là một trong các giá trị: 'Electric', 'Fire', 'Water', 'Grass', 'Psychic', 'Normal'.",
    );
  const newPokemon = {
    id,
    name: newName,
    type: newType,
    level: newLevel,
    hp: newHp,
  };
  pokemons.push(newPokemon);
  return alert(`Đã thêm Pokémon: ${newName} vào đội hình!`);
};

const deletePokemon = () => {
  const name = prompt("Nhập tên Pokemon cần xóa:");
  const findIndex = pokemons.findIndex(
    (s) => s.name.toUpperCase() === name.toUpperCase(),
  );
  console.log(findIndex);
  if (findIndex === -1) return alert(`Pokémon ${name} không có trong đội.`);
  const confrom = confirm("Bạn các chắc chắn muốn xóa Pokemon này không!");
  if (confrom) {
    const namePokemonDelete = pokemons[findIndex].name;
    delete pokemons[findIndex];
    return alert(`Đã xóa Pokémon ${namePokemonDelete} thành công!`);
  } else return alert("Đã hủy thao tác xóa.");
};

const viewPokemonList = (pokemons) => {
  const pokemonSort = pokemons.sort((a, b) => a["level"] - b["level"]);
  const out = pokemonSort.map(
    (s) => `${s.id} - ${s.name} - ${s.type} - ${s.level} - ${s.hp}\n`,
  );
  return alert(out);
};

const updatePokemon = () => {
  const name = prompt("Nhập tên Pokemon cần cập nhật:");
  const findIndex = pokemons.findIndex(
    (s) => s.name.toUpperCase() === name.toUpperCase(),
  );
  //   console.log(findIndex);
  if (findIndex === -1) return alert(`Pokémon ${name} không có trong đội.`);
  const newLevel = +prompt("Vui lòng nhập level Pokemon cần cập nhật:");
  if (newLevel > 100 || newLevel < 1)
    return alert("Cấp độ phải là số nguyên từ 1 đến 100.");
  const newHp = +prompt("Vui lòng nhập HP của Pokemon cần cập nhật:");
  if (newHp <= 0) return alert("HP phải là số và lớn hơn 0.");

  pokemons[findIndex].level = newLevel;
  pokemons[findIndex].hp = newHp;
  return alert(`Đã cập nhật Pokémon: ${pokemons[findIndex].name}`);
};

const searchFornName = () => {
  const name = prompt("Nhập tên Pokemon cần tìm:");
  const searchPokemon = pokemons.filter((s) =>
    s.name.toUpperCase().includes(name.toUpperCase()),
  );
  if (searchPokemon == false)
    return alert(`Không tìm thấy Pokémon nào có tên ${name}`);
  const out = searchPokemon.map(
    (s) => `${s.name}, Hệ: ${s.type}, Cấp: ${s.level}, HP: ${s.hp}\n`,
  );
  return alert(`Pokémon tìm thấy:\n${out}`);
};

const searchFornType = () => {
  const type = prompt("Nhập tên Pokemon cần tìm:");
  const searchPokemon = pokemons.filter(
    (s) => s.type.toUpperCase() === type.toUpperCase(),
  );
  if (searchPokemon == false)
    return alert(`Không có Pokémon nào thuộc hệ ${type}`);
  const out = searchPokemon.map(
    (s) => `${s.name}, Hệ: ${s.type}, Cấp: ${s.level}, HP: ${s.hp}\n`,
  );
  return alert(`Pokémon tìm thấy:\n${out}`);
};

const searchPokemon = () => {
  let loop = true;
  do {
    let choice = +prompt(
      "Vui lòng chọn lại loại tìm kiếm\n1. Tìm theo tên\n2. Tìm theo hệ\n0. Hủy tìm kiếm",
    );
    switch (choice) {
      case 1:
        searchFornName();
        break;
      case 2:
        searchFornType();
        break;
      case 0:
        loop = false;
        break;
      default:
        alert("Lựa chọn không hợp lệ! vui lòng nhập lại!");
        break;
    }
  } while (loop);
  return alert("Đã hủy tìm kiếm");
};

const filterPokemon = () => {
  const type = prompt("Nhập hệ Pokemon cần lọc:");
  if (type in ["Electric", "Fire", "Water", "Grass", "Psychic", "Normal"])
    return alert(
      "Hệ không hợp lệ. Phải là một trong các giá trị: 'Electric', 'Fire', 'Water', 'Grass', 'Psychic', 'Normal'.",
    );
  const searchPokemon = pokemons.filter(
    (s) => s.type.toUpperCase() === type.toUpperCase(),
  );
  if (searchPokemon == false)
    return alert(`Hiện tại đội chưa có Pokémon hệ ${type}`);
  const out = searchPokemon.map(
    (s) => `${s.name}, Hệ: ${s.type}, Cấp: ${s.level}, HP: ${s.hp}\n`,
  );
  return alert(`Pokémon lọc được:\n${out}`);
};

const totalPokemonTeam = () => {
  const totalLevel = pokemons.reduce((acc, aur) => acc + aur.level, 0);
  const totalHP = pokemons.reduce((acc, aur) => acc + aur.hp, 0);
  console.log(totalLevel);
  return alert(
    `Tổng sức mạnh đội hình hiện tại:\nTổng level: ${totalLevel}\nTổng HP: ${totalHP}`,
  );
};

const sortIncreaseForLevel = () => {
  const pokemonSort = pokemons.sort((a, b) => a["level"] - b["level"]);
  //   pokemons = pokemonSort;
  return viewPokemonList(pokemonSort);
};

const sortDecreaseForLevel = () => {
  const pokemonSort = pokemons.sort((a, b) => a["level"] - b["level"]);
  //   pokemons = pokemonSort;
  return viewPokemonList(pokemonSort);
};

const sortPokemon = () => {
  let loop = true;
  do {
    let choice = +prompt(
      "Vui lòng chọn lại loại sắp xếp theo cấp độ\n1. Tăng đần\n2. Giản đàn\n0. Hủy sắp xếp",
    );
    switch (choice) {
      case 1:
        sortIncreaseForLevel();
        break;
      case 2:
        sortDecreaseForLevel();
        break;
      case 0:
        loop = false;
        break;
      default:
        alert("Lựa chọn không hợp lệ! vui lòng nhập lại!");
        break;
    }
  } while (loop);
  return alert("Đã hủy sắp xếp");
};

const checkBalanceTeam = () => {};

let loop = true;
do {
  let choice = +prompt(
    "1. Thêm Pokemon\n2. Xóa Pokemon\n3. Hiện thị danh sách đội hình\n4. Cập nhật Pokemon\n5. Tìm Kiếm Pokemon\n6. Lọc Theo Hệ\n7. Tính Tổng Level và HP\n8. Sắp Xếp theo cấp độ (tăng/giảm)\n9. Kiểm tra độ cân bằng của đội hình\n0. Thoát",
  );
  switch (choice) {
    case 1:
      addPokemon();
      break;
    case 2:
      deletePokemon();
      break;
    case 3:
      viewPokemonList(pokemons);
      break;
    case 4:
      updatePokemon();
      break;
    case 5:
      searchPokemon();
      break;
    case 6:
      filterPokemon();
      break;
    case 7:
      totalPokemonTeam();
      break;
    case 8:
      sortPokemon();
      break;
    case 9:
      checkBalanceTeam();
      break;
    case 0:
      loop = false;
      break;
    default:
      alert("Lựa chọn không hợp lệ! vui lòng nhập lại!");
      break;
  }
} while (loop);
