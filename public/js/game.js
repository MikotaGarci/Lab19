$(document).ready(function() {
    let currentImages = [];
    let targetImage = '';
    let matchedPairs = 0;
    const totalPairs = 25;

    // Инициализация игры
    function initGame() {
        const category = $('#categorySelect').val();
        loadGame(category);
    }

    // Загрузка игры
    function loadGame(category) {
        // В реальном проекте здесь был бы AJAX запрос к серверу
        // Для демонстрации используем mock данные
        const mockImages = {
            animals: Array.from({length: 50}, (_, i) => `animals/animal${i + 1}.jpg`),
            insects: Array.from({length: 36}, (_, i) => `insects/insect${i + 1}.jpg`),
            fishes: Array.from({length: 45}, (_, i) => `fishes/fish${i + 1}.jpg`)
        };

        const categoryImages = mockImages[category] || mockImages.animals;
        generateGameBoard(categoryImages);
    }

    // Генерация игрового поля
    function generateGameBoard(images) {
        const gameBoard = $('#gameBoard');
        gameBoard.empty();
        matchedPairs = 0;

        // Выбираем случайные 25 изображений
        const selectedImages = [];
        const usedIndices = new Set();
        
        while (selectedImages.length < 25) {
            const randomIndex = Math.floor(Math.random() * images.length);
            if (!usedIndices.has(randomIndex)) {
                selectedImages.push(images[randomIndex]);
                usedIndices.add(randomIndex);
            }
        }

        currentImages = [...selectedImages];
        
        // Выбираем целевое изображение
        targetImage = selectedImages[Math.floor(Math.random() * selectedImages.length)];
        
        // Отображаем целевое изображение
        $('#currentImage').css({
            'background-image': `url('images/${targetImage}')`,
            'background-size': 'cover',
            'background-position': 'center'
        });

        // Создаем игровые квадраты
        selectedImages.forEach((image, index) => {
            const square = $('<div>')
                .addClass('game-square')
                .attr('data-image', image)
                .css({
                    'background-image': `url('images/${image}')`,
                    'background-size': 'cover',
                    'background-position': 'center'
                });

            // Делаем квадраты перетаскиваемыми
            square.draggable({
                revert: 'invalid',
                helper: 'clone'
            });

            // Делаем текущее изображение принимающим
            $('#currentImage').droppable({
                accept: '.game-square',
                drop: function(event, ui) {
                    const draggedImage = ui.draggable.attr('data-image');
                    if (draggedImage === targetImage) {
                        handleCorrectMatch(ui.draggable);
                    }
                }
            });

            gameBoard.append(square);
        });
    }

    // Обработка правильного совпадения
    function handleCorrectMatch($element) {
        $element.addClass('matched').draggable('disable');
        matchedPairs++;

        if (matchedPairs === totalPairs) {
            // Все пары найдены
            setTimeout(() => {
                $('#successDialog').dialog({
                    modal: true,
                    buttons: {
                        "OK": function() {
                            $(this).dialog("close");
                            initGame(); // Начать заново
                        }
                    }
                });
            }, 500);
        } else {
            // Генерируем новую игру с новыми изображениями
            setTimeout(() => {
                const category = $('#categorySelect').val();
                loadGame(category);
            }, 1000);
        }
    }

    // Обработчики событий
    $('#categorySelect').change(function() {
        initGame();
    });

    $('#restartGame').click(function() {
        initGame();
    });

    // Начало игры
    initGame();
});