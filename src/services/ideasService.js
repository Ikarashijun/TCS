const ideasRepository = require("../repositories/ideasRepository");

const getAllIdeas = async () => {
  return await ideasRepository.findAll();
};

const createIdea = async (data) => {
  return await ideasRepository.create(data);
};

module.exports = { getAllIdeas, createIdea };

//類似度の計算はここですべきなのか？後で実装
