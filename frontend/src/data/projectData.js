export const PROJECT_META = {
  title:
    'A ResNet18–PCA–Variational Quantum Classifier for Binary EuroSAT Image Classification',
  subtitle: 'An Empirical Comparison with Support Vector Machine',
  domainTags: [
    'Quantum Machine Learning',
    'Remote Sensing',
    'EuroSAT Binary Classification',
    'Hybrid Classical–Quantum',
  ],
  authors: ['Aaron M Daniel', 'Gokul Krishnan'],
  program: 'M.Tech Computer Science & Engineering',
  description:
    'A hybrid quantum-classical image classification pipeline combining frozen ResNet18 deep feature extraction, StandardScaler normalization, PCA dimensionality reduction (512 → 8), and an 8-qubit Variational Quantum Classifier (VQC), benchmarked empirically against a classical Support Vector Machine on identical 8-dimensional PCA features.',
};

export const OVERVIEW_CARDS = [
  {
    id: 'remote-sensing',
    title: 'Remote Sensing Image Classification',
    description:
      'Automated land-use and land-cover categorization of multispectral/RGB satellite patches from the EuroSAT benchmark dataset.',
    accent: 'blue',
  },
  {
    id: 'binary-task',
    title: 'Binary Forest vs. Highway Task',
    description:
      'Focused binary discrimination between natural canopy textures (Forest, Label 0) and linear transportation corridors (Highway, Label 1).',
    accent: 'blue',
  },
  {
    id: 'resnet18',
    title: 'Deep Feature Extraction (ResNet18)',
    description:
      'Frozen ImageNet-pretrained ResNet18 backbone extracts compact 512-dimensional semantic representations from 224×224 RGB satellite inputs.',
    accent: 'blue',
  },
  {
    id: 'pca',
    title: 'PCA Dimensionality Reduction',
    description:
      'StandardScaler followed by PCA (fit strictly on training data) compresses 512 deep features into 8 principal components for qubit-efficient encoding.',
    accent: 'violet',
  },
  {
    id: 'vqc',
    title: 'Eight-Qubit Variational Quantum Classifier',
    description:
      'Angle-encoded 8-qubit PennyLane circuit with 2 trainable RY–RZ variational layers, linear CNOT entanglement, Pauli-Z measurements, and a linear head.',
    accent: 'violet',
  },
  {
    id: 'svm',
    title: 'Empirical Comparison with SVM',
    description:
      'Controlled benchmark where a classical SVC pipeline receives the exact same 8-D PCA test features to evaluate generalization and trade-offs.',
    accent: 'blue',
  },
];

export const DATASET_SUMMARY = {
  datasetName: 'EuroSAT (Binary Subset)',
  randomSeed: 42,
  splitRatio: '70% Train / 15% Validation / 15% Test (Stratified)',
  classes: [
    { name: 'Forest', label: 0, count: 3000, percentage: 54.55, color: '#10b981' },
    { name: 'Highway', label: 1, count: 2500, percentage: 45.45, color: '#38bdf8' },
  ],
  totalImages: 5500,
  partitions: [
    { partition: 'Training', ratio: '70%', forest: 2100, highway: 1750, total: 3850 },
    { partition: 'Validation', ratio: '15%', forest: 450, highway: 375, total: 825 },
    { partition: 'Test', ratio: '15%', forest: 450, highway: 375, total: 825 },
  ],
};

export const PCA_EXPLAINED_VARIANCE = [
  { component: 'PC1', ratio: 29.63 },
  { component: 'PC2', ratio: 3.48 },
  { component: 'PC3', ratio: 3.04 },
  { component: 'PC4', ratio: 2.63 },
  { component: 'PC5', ratio: 2.43 },
  { component: 'PC6', ratio: 1.89 },
  { component: 'PC7', ratio: 1.68 },
  { component: 'PC8', ratio: 1.56 },
];

export const ARCHITECTURE_NODES = {
  trunk: [
    {
      id: 'eurosat',
      step: '01',
      title: 'EuroSAT RGB Images',
      meta: '5,500 images (2 classes)',
      sourceFile: 'prepare_dataset.py',
      detail:
        'Binary subset comprising 3,000 Forest (label 0) and 2,500 Highway (label 1) EuroSAT images, stratified into 3,850 training, 825 validation, and 825 held-out test samples using random_state=42.',
      specs: ['Forest (0): 3,000', 'Highway (1): 2,500', 'Split: 70 / 15 / 15'],
    },
    {
      id: 'preprocessing',
      step: '02',
      title: 'Image Preprocessing',
      meta: '224×224 · ImageNet Norm',
      sourceFile: 'extract_features.py',
      detail:
        'Each image is opened via PIL, converted to 3-channel RGB, resized to 224×224 pixels, converted to a PyTorch tensor, and normalized using ImageNet channel statistics.',
      specs: [
        'Resize: (224, 224)',
        'mean = [0.485, 0.456, 0.406]',
        'std = [0.229, 0.224, 0.225]',
      ],
    },
    {
      id: 'resnet18',
      step: '03',
      title: 'Frozen Pretrained ResNet18',
      meta: 'ResNet18_Weights.DEFAULT',
      sourceFile: 'extract_features.py',
      detail:
        'Pretrained ResNet18 loaded in eval() mode with all parameters frozen (requires_grad = False). The final fully connected classification head is removed via list(resnet.children())[:-1].',
      specs: ['Backbone: ResNet18', 'Weights: ImageNet Default', 'Gradients: Frozen'],
    },
    {
      id: 'features-512',
      step: '04',
      title: '512-D Feature Extraction',
      meta: 'Tensor → (N, 512)',
      sourceFile: 'extract_features.py',
      detail:
        'Global average pooled embeddings of shape (batch, 512, 1, 1) are flattened to 512-dimensional float32 feature vectors and saved per split (features_train.npy, features_validation.npy, features_test.npy).',
      specs: ['Train: (3850, 512)', 'Validation: (825, 512)', 'Test: (825, 512)'],
    },
    {
      id: 'scaler',
      step: '05',
      title: 'StandardScaler',
      meta: 'Fit on Train Split Only',
      sourceFile: 'apply_pca.py',
      detail:
        'Zero-mean, unit-variance standardization is fitted strictly on the 3,850 training feature vectors and then applied via transform() to validation and test splits to prevent data leakage.',
      specs: ['fit_transform(X_train)', 'transform(X_val)', 'transform(X_test)'],
    },
    {
      id: 'pca',
      step: '06',
      title: 'PCA Reduction (512 → 8)',
      meta: '8 Components · 46.36% Var',
      sourceFile: 'apply_pca.py',
      detail:
        'Principal Component Analysis (n_components=8, random_state=42) fitted strictly on scaled training features projects 512-D embeddings into 8 orthogonal features shared identically by both downstream classifiers.',
      specs: ['Output: (N, 8)', 'Total Explained Var: 46.36%', 'Shared by VQC & SVM'],
    },
  ],
  quantumBranch: [
    {
      id: 'angle-encoding',
      step: 'A1',
      title: 'Quantum Angle Encoding',
      meta: 'π · tanh(x / 3.0) → RY',
      sourceFile: 'train_hybrid_model.py',
      detail:
        'Each of the 8 PCA features is smoothly bounded into (-π, π) using θᵢ = π · tanh(xᵢ / 3.0) and encoded onto one corresponding qubit wire via single-qubit RY(θᵢ) rotations.',
      specs: ['8 Qubits (wires 0..7)', 'Range: (-π, π)', 'Gate: qml.RY(inputs[..., i])'],
    },
    {
      id: 'vqc-ansatz',
      step: 'A2',
      title: '2-Layer Variational Circuit',
      meta: 'RY, RZ + Linear CNOT',
      sourceFile: 'vqc_model.py / train_hybrid_model.py',
      detail:
        'Two variational layers each apply trainable RY and RZ rotations on all 8 qubits (2 × 8 × 2 = 32 quantum parameters), followed by linear nearest-neighbor CNOT gates on pairs [0,1] through [6,7].',
      specs: ['N_LAYERS = 2', 'Quantum Params = 32', 'Linear CNOT: wires [i, i+1]'],
    },
    {
      id: 'pauli-z',
      step: 'A3',
      title: 'Pauli-Z Measurements',
      meta: '8 Expectation Values',
      sourceFile: 'train_hybrid_model.py',
      detail:
        'Each qubit is measured in the computational Z-basis via qml.expval(qml.PauliZ(i)), returning an 8-dimensional real vector bounded in [-1, 1] via PennyLane TorchLayer.',
      specs: ['Observable: PauliZ(0..7)', 'Output Shape: (batch, 8)', 'Diff: backprop'],
    },
    {
      id: 'linear-head',
      step: 'A4',
      title: 'Classical Linear Head & Prediction',
      meta: 'nn.Linear(8, 2) → Forest / Highway',
      sourceFile: 'train_hybrid_model.py',
      detail:
        'A classical PyTorch linear layer maps the 8 expectation values to 2 class logits (18 parameters: 16 weights + 2 biases). Trained end-to-end with CrossEntropyLoss and Adam (lr=0.001) for 20 epochs.',
      specs: ['Total Trainable Params: 50', 'Loss: CrossEntropyLoss', 'Output: Forest (0) / Highway (1)'],
    },
  ],
  classicalBranch: [
    {
      id: 'svm-input',
      step: 'B1',
      title: 'Shared 8-D PCA Features',
      meta: 'Identical X_train/val/test_pca',
      sourceFile: 'train_svm_baseline.py',
      detail:
        'The classical baseline consumes the exact same 8-dimensional PCA feature arrays (X_train_pca.npy, X_validation_pca.npy, X_test_pca.npy) without quantum angle compression.',
      specs: ['Train: (3850, 8)', 'Validation: (825, 8)', 'Test: (825, 8)'],
    },
    {
      id: 'svm-pipeline',
      step: 'B2',
      title: 'SVM Pipeline & GridSearchCV',
      meta: 'StandardScaler + SVC(balanced)',
      sourceFile: 'train_svm_baseline.py',
      detail:
        'A scikit-learn Pipeline applies StandardScaler followed by SVC(class_weight="balanced"). Hyperparameters are tuned using 3-fold StratifiedKFold (seed=42) optimizing macro F1 over linear/RBF kernels, C ∈ {0.1, 1, 10}, and gamma ∈ {scale, 0.1, 1}.',
      specs: ['Kernels: linear, rbf', 'CV: 3-fold StratifiedKFold', 'Scoring: f1_macro'],
    },
    {
      id: 'svm-prediction',
      step: 'B3',
      title: 'Classical Prediction',
      meta: 'Held-out Test → Forest / Highway',
      sourceFile: 'evaluate_models.py',
      detail:
        'The refitted best_svm_model.joblib predicts directly on the untouched 825-image PCA test set, producing Forest (0) or Highway (1) classifications.',
      specs: ['Untouched Test Set: 825', 'Output: Forest (0) / Highway (1)'],
    },
  ],
};

export const QUANTUM_CONFIG = [
  { parameter: 'Number of Qubits', value: '8' },
  { parameter: 'Variational Layers', value: '2' },
  { parameter: 'Batch Size', value: '16' },
  { parameter: 'Epochs', value: '20' },
  { parameter: 'Learning Rate', value: '0.001' },
  { parameter: 'Optimizer', value: 'Adam' },
  { parameter: 'Quantum Simulator', value: 'PennyLane default.qubit' },
  { parameter: 'Trainable Parameters', value: '50 (32 quantum + 18 linear head)' },
];

// Exact metrics verified from results/test_model_comparison.csv
export const DEFAULT_TEST_RESULTS = [
  {
    model: 'Hybrid Quantum-Classical',
    accuracy: 0.8739393939393939,
    precision_macro: 0.8732973184995008,
    recall_macro: 0.8722222222222222,
    f1_macro: 0.8727123833938617,
    precision_weighted: 0.8738508318097534,
    recall_weighted: 0.8739393939393939,
    f1_weighted: 0.8738485042693546,
  },
  {
    model: 'SVM',
    accuracy: 0.9975757575757576,
    precision_macro: 0.997787610619469,
    recall_macro: 0.9973333333333334,
    f1_macro: 0.9975544541541672,
    precision_weighted: 0.997586484312148,
    recall_weighted: 0.9975757575757576,
    f1_weighted: 0.9975752042401319,
  },
];

// Exact counts verified from results/test_predictions.csv (n = 825)
export const CONFUSION_MATRICES = {
  hybrid: {
    title: 'Hybrid Quantum-Classical Confusion Matrix',
    image: './assets/results/hybrid_confusion_matrix.png',
    accuracyText: '87.39% (721 / 825 correct)',
    tn: 401, // Actual Forest (0), Predicted Forest (0)
    fp: 49,  // Actual Forest (0), Predicted Highway (1)
    fn: 55,  // Actual Highway (1), Predicted Forest (0)
    tp: 320, // Actual Highway (1), Predicted Highway (1)
  },
  svm: {
    title: 'SVM Baseline Confusion Matrix',
    image: './assets/results/svm_confusion_matrix.png',
    accuracyText: '99.76% (823 / 825 correct)',
    tn: 450, // Actual Forest (0), Predicted Forest (0)
    fp: 0,   // Actual Forest (0), Predicted Highway (1)
    fn: 2,   // Actual Highway (1), Predicted Forest (0)
    tp: 373, // Actual Highway (1), Predicted Highway (1)
  },
};

export const TECH_STACK = [
  {
    name: 'Python',
    version: '3.x',
    category: 'Core Language',
    purpose: 'Pipeline scripting for dataset splitting, feature extraction, PCA, training, and evaluation.',
  },
  {
    name: 'PyTorch',
    version: '2.14.1',
    category: 'Deep Learning & Hybrid Autograd',
    purpose: 'ResNet18 inference, tensor dataloaders, CrossEntropyLoss, Adam optimizer, and hybrid nn.Module.',
  },
  {
    name: 'Torchvision',
    version: '0.29.1',
    category: 'Pretrained Vision Backbone',
    purpose: 'Provides ImageNet-pretrained ResNet18 weights and image resizing/normalization transforms.',
  },
  {
    name: 'PennyLane',
    version: '0.45.1',
    category: 'Quantum Machine Learning',
    purpose: 'Builds and differentiates the 8-qubit VQC on default.qubit via qml.qnn.TorchLayer.',
  },
  {
    name: 'Scikit-learn',
    version: '1.9.1',
    category: 'Classical ML & Preprocessing',
    purpose: 'Stratified splitting, StandardScaler, PCA (512→8), SVC, GridSearchCV, and evaluation metrics.',
  },
  {
    name: 'NumPy',
    version: '2.5.4',
    category: 'Numerical Computing',
    purpose: 'Manages .npy feature/PCA arrays, angle encoding transformations, and array verification.',
  },
  {
    name: 'Pandas',
    version: '3.1.0',
    category: 'Tabular Data & Logs',
    purpose: 'Reads split CSV manifests and exports model comparison metrics and prediction tables.',
  },
  {
    name: 'Matplotlib',
    version: '3.11.2',
    category: 'Scientific Plotting',
    purpose: 'Generates the bar comparison plot and confusion matrix heatmaps in results/.',
  },
  {
    name: 'Joblib & Pillow',
    version: '1.6.0 / 13.0.0',
    category: 'Serialization & Imaging',
    purpose: 'Persists fitted StandardScaler/PCA/SVM models and decodes RGB EuroSAT image files.',
  },
];

export const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'dataset', label: 'Dataset' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'quantum-circuit', label: 'VQC Circuit' },
  { id: 'results', label: 'Results' },
  { id: 'confusion-matrices', label: 'Matrices' },
  { id: 'discussion', label: 'Discussion' },
  { id: 'tech-stack', label: 'Stack' },
  { id: 'conclusion', label: 'Conclusion' },
];
