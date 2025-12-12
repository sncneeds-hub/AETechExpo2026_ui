import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Server, Database, AlertTriangle, CheckCircle, Terminal, Code, ExternalLink } from 'lucide-react';

export default function BackendSetupGuide() {
  const currentApiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  const isLocalhost = currentApiUrl.includes('localhost');

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Backend Server Not Connected</AlertTitle>
          <AlertDescription>
            The Admin Dashboard requires a MongoDB backend server to display data. 
            {isLocalhost && ' The backend server is not running on localhost:5000.'}
          </AlertDescription>
        </Alert>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Server className="w-5 h-5" />
              Backend Setup Required
            </CardTitle>
            <CardDescription>
              Follow these steps to connect your MongoDB backend
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1 */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="font-mono">Step 1</Badge>
                <h3 className="font-semibold flex items-center gap-2">
                  <Database className="w-4 h-4" />
                  Start MongoDB Backend Server
                </h3>
              </div>
              <p className="text-sm text-muted-foreground ml-16">
                The backend server code is located in the <code className="bg-muted px-1 py-0.5 rounded">/server</code> directory.
              </p>
              <div className="ml-16 bg-muted p-4 rounded-lg space-y-2">
                <p className="text-xs text-muted-foreground">Navigate to server directory and install dependencies:</p>
                <pre className="bg-background p-3 rounded text-xs overflow-x-auto">
                  <code>cd server{'\n'}npm install{'\n'}npm run dev</code>
                </pre>
              </div>
            </div>

            {/* Step 2 */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="font-mono">Step 2</Badge>
                <h3 className="font-semibold flex items-center gap-2">
                  <Terminal className="w-4 h-4" />
                  Configure MongoDB Connection
                </h3>
              </div>
              <p className="text-sm text-muted-foreground ml-16">
                Create a <code className="bg-muted px-1 py-0.5 rounded">.env</code> file in the server directory with your MongoDB URI.
              </p>
              <div className="ml-16 bg-muted p-4 rounded-lg space-y-2">
                <p className="text-xs text-muted-foreground">Example .env file:</p>
                <pre className="bg-background p-3 rounded text-xs overflow-x-auto">
                  <code>
                    PORT=5000{'\n'}
                    MONGODB_URI=mongodb://localhost:27017/ae-tech-expo-2026{'\n'}
                    # Or MongoDB Atlas:{'\n'}
                    # MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/ae-tech-expo-2026{'\n'}
                    NODE_ENV=development{'\n'}
                    JWT_SECRET=your-secret-key-here
                  </code>
                </pre>
              </div>
            </div>

            {/* Step 3 */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="font-mono">Step 3</Badge>
                <h3 className="font-semibold flex items-center gap-2">
                  <Code className="w-4 h-4" />
                  Configure Frontend API URL
                </h3>
              </div>
              <p className="text-sm text-muted-foreground ml-16">
                For local development, the frontend is configured to use <code className="bg-muted px-1 py-0.5 rounded">{currentApiUrl}</code>
              </p>
              <div className="ml-16 space-y-2">
                <Alert>
                  <CheckCircle className="h-4 w-4" />
                  <AlertTitle>Current API URL</AlertTitle>
                  <AlertDescription>
                    <code className="text-xs bg-background px-2 py-1 rounded">{currentApiUrl}</code>
                  </AlertDescription>
                </Alert>
                {!isLocalhost && (
                  <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Production Deployment</AlertTitle>
                    <AlertDescription className="text-xs">
                      For production, set the <code>VITE_API_URL</code> environment variable to your deployed backend URL.
                      Add it as a secret in Blink project settings.
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            </div>

            {/* Documentation Links */}
            <div className="pt-4 border-t space-y-2">
              <h4 className="font-semibold text-sm flex items-center gap-2">
                <ExternalLink className="w-4 h-4" />
                Documentation
              </h4>
              <div className="space-y-1 ml-6">
                <a 
                  href="/server/README.md" 
                  target="_blank"
                  className="text-sm text-primary hover:underline block"
                >
                  → Server Setup Guide (server/README.md)
                </a>
                <a 
                  href="/MONGODB_MIGRATION.md" 
                  target="_blank"
                  className="text-sm text-primary hover:underline block"
                >
                  → MongoDB Migration Guide
                </a>
                <a 
                  href="/JWT_AUTHENTICATION.md" 
                  target="_blank"
                  className="text-sm text-primary hover:underline block"
                >
                  → JWT Authentication Guide
                </a>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Quick Test</CardTitle>
            <CardDescription>Check if your backend is running</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">
              Once the server is running, visit this URL to check the health endpoint:
            </p>
            <a 
              href={currentApiUrl.replace('/api', '/api/health')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-primary hover:underline bg-muted px-3 py-2 rounded"
            >
              <CheckCircle className="w-4 h-4" />
              {currentApiUrl.replace('/api', '/api/health')}
              <ExternalLink className="w-3 h-3" />
            </a>
            <p className="text-xs text-muted-foreground mt-3">
              If you see a JSON response with "status": "ok", your backend is working correctly.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
