import { defineStore } from "pinia";
import { ref, reactive, toRaw } from "vue";
import { State, Action } from "@/types/constant";
import { useCharacterStore, useMapStore } from "@/stores";
import { Filesystem, Directory, Encoding } from "@capacitor/filesystem";
import gameData from "@/assets/gameData/gameData1.json";

export const useStateStore = defineStore("state", () => {
  const currentState = ref<State>(State.MOVE);
  const dialogStatuses = reactive<DialogStatuses>({
    blueMan15L: 0, //0未兑换,1已兑换
    redMan15L: 0, //0未兑换,1已兑换
    demon16L: 0, //红恶魔对话
    fairy: 0, //精灵谈话状态
    thief: 0, //小偷谈话状态
    princess: 0, //公主谈话状态
  });
  // 是否存在存档
  let hasSave: boolean = false;

  // 方法
  function reset(): void {
    Object.assign(dialogStatuses, gameData.state.dialogStatuses);
    currentState.value = State.MOVE;
    hasSave = false;
  }

  function changeState(state: State): void {
    currentState.value = state;
  }

  function changeDialogStatus(dialogName: string, value: number): void {
    dialogStatuses[dialogName as keyof typeof dialogStatuses] = value;
  }

  const exportData = (): GameStateData => {
    return {
      hasSave: hasSave,
      dialogStatuses: toRaw(dialogStatuses),
    };
  };
  const setState = (gameStateData: GameStateData): boolean => {
    Object.assign(dialogStatuses, gameStateData.dialogStatuses);
    return true;
  };

  // 游戏存档
  async function saveGame(): Promise<boolean> {
    const characterStore = useCharacterStore();
    const mapStore = useMapStore();
    
    // 角色数据
    const character: GameCharacterData = characterStore.exportData();
    // 地图数据
    let map: GameMapData = mapStore.exportData();
    // 状态数据
    const state: GameStateData = exportData();

    state.hasSave = true;
    // 导出数据
    const gameData = {
      character: character,
      map: map,
      state: state,
    };
    try {
      await Filesystem.writeFile({
        path: "saves/saveGame.json",
        data: JSON.stringify(gameData),
        directory: Directory.Data,
        recursive: true,
        encoding: Encoding.UTF8,
      });
      return true;
    } catch (error) {
      console.log(error);
      return false;
    }
  }

  async function loadGameSave(): Promise<boolean> {
    const mapStore = useMapStore();
    const characterStore = useCharacterStore();
    try {
      const fileResult = await Filesystem.readFile({
        path: "saves/saveGame.json",
        directory: Directory.Data,
        encoding: Encoding.UTF8,
      });
      if (typeof fileResult.data !== "string") {
        throw new Error("File data is not a string");
      }
      // 监测是否有存档
      const data: GameData = JSON.parse(fileResult.data);
      if (data.state.hasSave === true) {
        mapStore.setMap(data.map);
        characterStore.setCharacter(data.character);
        setState(data.state);
        return true;
      }
      return false;
    } catch (error) {
      console.log(error);
      return false;
    }
  }

  async function clearSave(): Promise<boolean> {
    try {
      await Filesystem.writeFile({
        path: "saves/saveGame.json",
        data: "",
        directory: Directory.Data,
        encoding: Encoding.UTF8,
      });
      return true;
    } catch (error) {
      console.log(error);
      return false;
    }
  }

  return {
    reset,
    currentState,
    dialogStatuses,
    changeState,
    changeDialogStatus,
    saveGame,
    loadGameSave,
    clearSave,
  };
});
